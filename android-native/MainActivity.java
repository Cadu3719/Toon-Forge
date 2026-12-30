package com.karmazone.toonforge;

import android.Manifest;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.media.MediaScannerConnection;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.provider.Settings;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

import androidx.annotation.NonNull;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;

import com.getcapacitor.BridgeActivity;

import org.json.JSONObject;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

public class MainActivity extends BridgeActivity {
    private static final int REQ_PERMS = 4783;
    private static final String ROOT_NAME = "Toon Forge";
    private static final String[] DOC_SUBS = {"Projects", "Films", "Brushes", "Gradients", "Fonts"};
    private static final Set<String> ALLOWED_SUBS = Collections.unmodifiableSet(
        new HashSet<>(Arrays.asList(DOC_SUBS))
    );

    private static class PendingSave {
        final File tempFile;
        final String sub;
        final String filename;
        final String mime;

        PendingSave(File tempFile, String sub, String filename, String mime) {
            this.tempFile = tempFile;
            this.sub = sub;
            this.filename = filename;
            this.mime = mime;
        }
    }

    private final Map<String, PendingSave> pendingSaves = new HashMap<>();
    private boolean bridgeAttached = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        attachNativeBridge();
        requestNeededRuntimePermissions();
        ensureFoldersInternal();
    }

    @Override
    public void onResume() {
        super.onResume();
        attachNativeBridge();
        if (hasAnyStoragePermission()) {
            ensureFoldersInternal();
        }
    }

    private void attachNativeBridge() {
        try {
            if (getBridge() != null) {
                WebView wv = getBridge().getWebView();
                if (wv != null) {
                    try {
                        wv.getSettings().setMediaPlaybackRequiresUserGesture(false);
                    } catch (Throwable ignored) {
                    }
                    if (!bridgeAttached) {
                        wv.addJavascriptInterface(new ToonForgeNativeBridge(), "ToonForgeNative");
                        bridgeAttached = true;
                    }
                }
            }
        } catch (Throwable ignored) {
        }
    }

    private boolean isGranted(String perm) {
        return ContextCompat.checkSelfPermission(this, perm) == PackageManager.PERMISSION_GRANTED;
    }

    private boolean hasAllFilesAccess() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            try {
                return Environment.isExternalStorageManager();
            } catch (Throwable ignored) {
                return false;
            }
        }
        return true;
    }

    private boolean hasAnyStoragePermission() {
        if (hasAllFilesAccess()) return true;
        if (Build.VERSION.SDK_INT >= 33) {
            return isGranted(Manifest.permission.READ_MEDIA_IMAGES)
                || isGranted(Manifest.permission.READ_MEDIA_VIDEO)
                || isGranted(Manifest.permission.READ_MEDIA_AUDIO);
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            return isGranted(Manifest.permission.READ_EXTERNAL_STORAGE);
        }
        return isGranted(Manifest.permission.WRITE_EXTERNAL_STORAGE);
    }

    private boolean hasMicPermission() {
        return isGranted(Manifest.permission.RECORD_AUDIO);
    }

    private void requestNeededRuntimePermissions() {
        List<String> needed = new ArrayList<>();
        if (!hasMicPermission()) {
            needed.add(Manifest.permission.RECORD_AUDIO);
        }
        if (Build.VERSION.SDK_INT >= 33) {
            if (!isGranted(Manifest.permission.READ_MEDIA_IMAGES)) {
                needed.add(Manifest.permission.READ_MEDIA_IMAGES);
            }
            if (!isGranted(Manifest.permission.READ_MEDIA_VIDEO)) {
                needed.add(Manifest.permission.READ_MEDIA_VIDEO);
            }
            if (!isGranted(Manifest.permission.READ_MEDIA_AUDIO)) {
                needed.add(Manifest.permission.READ_MEDIA_AUDIO);
            }
        } else {
            if (!isGranted(Manifest.permission.READ_EXTERNAL_STORAGE)) {
                needed.add(Manifest.permission.READ_EXTERNAL_STORAGE);
            }
            if (Build.VERSION.SDK_INT <= Build.VERSION_CODES.Q
                && !isGranted(Manifest.permission.WRITE_EXTERNAL_STORAGE)) {
                needed.add(Manifest.permission.WRITE_EXTERNAL_STORAGE);
            }
        }
        if (!needed.isEmpty()) {
            ActivityCompat.requestPermissions(this, needed.toArray(new String[0]), REQ_PERMS);
        }
    }

    private void openAllFilesAccessSettings() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.R) return;
        try {
            Intent intent = new Intent(Settings.ACTION_MANAGE_APP_ALL_FILES_ACCESS_PERMISSION);
            intent.setData(Uri.parse("package:" + getPackageName()));
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(intent);
        } catch (Throwable ignored) {
            try {
                Intent fallback = new Intent(Settings.ACTION_MANAGE_ALL_FILES_ACCESS_PERMISSION);
                fallback.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(fallback);
            } catch (Throwable ignored2) {
            }
        }
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, @NonNull String[] permissions, @NonNull int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == REQ_PERMS) {
            ensureFoldersInternal();
        }
    }

    private String sanitizeSub(String raw) {
        if (raw == null) return "Films";
        String trimmed = raw.trim();
        return ALLOWED_SUBS.contains(trimmed) ? trimmed : "Films";
    }

    private String sanitizeFileName(String raw) {
        String s = raw == null ? "Animation" : raw.trim();
        s = s.replace('\\', '_').replace('/', '_').replace("..", ".");
        s = s.replaceAll("[<>:\"|?*\\x00-\\x1f]", "_");
        while (s.startsWith(".") || s.startsWith("_")) {
            s = s.substring(1);
        }
        if (s.isEmpty()) return "Animation";
        if (s.length() > 100) {
            int dot = s.lastIndexOf('.');
            if (dot > 0 && s.length() - dot <= 14) {
                String ext = s.substring(dot);
                s = s.substring(0, Math.max(1, 100 - ext.length())) + ext;
            } else {
                s = s.substring(0, 100);
            }
        }
        return s;
    }

    private File getDocsRoot() {
        File docs = Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOCUMENTS);
        return new File(docs, ROOT_NAME);
    }

    private boolean ensureFoldersInternal() {
        int ok = 0;
        try {
            File root = getDocsRoot();
            if (!root.exists()) {
                root.mkdirs();
            }
            List<String> scanPaths = new ArrayList<>();
            for (String sub : DOC_SUBS) {
                File f = new File(root, sub);
                if (f.exists() || f.mkdirs()) {
                    ok++;
                    scanPaths.add(f.getAbsolutePath());
                }
            }
            if (!scanPaths.isEmpty()) {
                try {
                    MediaScannerConnection.scanFile(
                        getApplicationContext(),
                        scanPaths.toArray(new String[0]),
                        null,
                        null
                    );
                } catch (Throwable ignored) {
                }
            }
        } catch (Throwable ignored) {
        }
        return ok > 0;
    }

    private String commitTempFile(PendingSave ps) throws Exception {
        String sub = sanitizeSub(ps.sub);
        String name = sanitizeFileName(ps.filename);
        String mime = (ps.mime == null || ps.mime.trim().isEmpty())
            ? "application/octet-stream"
            : ps.mime.trim();
        String relDir = Environment.DIRECTORY_DOCUMENTS + "/" + ROOT_NAME + "/" + sub;
        String displayPath = "Documents/" + ROOT_NAME + "/" + sub + "/" + name;

        // 1. Direct File write when permitted (Android <= 10 or All Files Access granted)
        try {
            File root = getDocsRoot();
            File dir = new File(root, sub);
            if (!dir.exists()) dir.mkdirs();
            File target = new File(dir, name);
            try (InputStream in = new FileInputStream(ps.tempFile);
                 OutputStream out = new FileOutputStream(target, false)) {
                byte[] buf = new byte[16384];
                int n;
                while ((n = in.read(buf)) > 0) {
                    out.write(buf, 0, n);
                }
                out.flush();
            }
            if (target.exists() && target.length() > 0) {
                try {
                    MediaScannerConnection.scanFile(
                        getApplicationContext(),
                        new String[]{target.getAbsolutePath()},
                        new String[]{mime},
                        null
                    );
                } catch (Throwable ignored) {
                }
                JSONObject ok = new JSONObject();
                ok.put("ok", true);
                ok.put("via", "file");
                ok.put("path", displayPath);
                ok.put("filename", target.getName());
                return ok.toString();
            }
        } catch (Throwable ignored) {
            // Fall through to MediaStore for Android 10–15 Scoped Storage
        }

        // 2. MediaStore.Files write (works on Android 10–15 Scoped Storage without special permissions!)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            ContentResolver cr = getContentResolver();
            Uri collection = MediaStore.Files.getContentUri("external");
            ContentValues cv = new ContentValues();
            cv.put(MediaStore.MediaColumns.DISPLAY_NAME, name);
            cv.put(MediaStore.MediaColumns.MIME_TYPE, mime);
            cv.put(MediaStore.MediaColumns.RELATIVE_PATH, relDir + "/");
            cv.put(MediaStore.MediaColumns.IS_PENDING, 1);

            Uri uri = cr.insert(collection, cv);
            if (uri == null) {
                // Retry with generic octet-stream MIME if the system rejected a custom MIME
                cv.put(MediaStore.MediaColumns.MIME_TYPE, "application/octet-stream");
                uri = cr.insert(collection, cv);
            }
            if (uri != null) {
                try (InputStream in = new FileInputStream(ps.tempFile);
                     OutputStream out = cr.openOutputStream(uri, "w")) {
                    if (out == null) throw new Exception("Unable to open MediaStore output stream");
                    byte[] buf = new byte[16384];
                    int n;
                    while ((n = in.read(buf)) > 0) {
                        out.write(buf, 0, n);
                    }
                    out.flush();
                } catch (Exception copyErr) {
                    try { cr.delete(uri, null, null); } catch (Throwable ignored) {}
                    throw copyErr;
                }
                ContentValues done = new ContentValues();
                done.put(MediaStore.MediaColumns.IS_PENDING, 0);
                cr.update(uri, done, null, null);

                JSONObject ok = new JSONObject();
                ok.put("ok", true);
                ok.put("via", "mediastore");
                ok.put("path", displayPath);
                ok.put("filename", name);
                ok.put("uri", uri.toString());
                return ok.toString();
            }
        }

        throw new Exception("Unable to write to " + displayPath);
    }

    public class ToonForgeNativeBridge {
        @JavascriptInterface
        public String getPermissionStatus() {
            try {
                JSONObject o = new JSONObject();
                o.put("mic", hasMicPermission());
                o.put("storage", hasAnyStoragePermission());
                o.put("allFiles", hasAllFilesAccess());
                o.put("sdk", Build.VERSION.SDK_INT);
                return o.toString();
            } catch (Throwable e) {
                return "{}";
            }
        }

        @JavascriptInterface
        public boolean hasMicPermission() {
            return MainActivity.this.hasMicPermission();
        }

        @JavascriptInterface
        public boolean hasStoragePermission() {
            return MainActivity.this.hasAnyStoragePermission();
        }

        @JavascriptInterface
        public boolean hasAllFilesAccess() {
            return MainActivity.this.hasAllFilesAccess();
        }

        @JavascriptInterface
        public void requestPermissions(final boolean openAllFilesIfNeeded) {
            runOnUiThread(() -> {
                requestNeededRuntimePermissions();
                if (openAllFilesIfNeeded && Build.VERSION.SDK_INT >= Build.VERSION_CODES.R && !MainActivity.this.hasAllFilesAccess()) {
                    openAllFilesAccessSettings();
                }
            });
        }

        @JavascriptInterface
        public String ensureFolders() {
            boolean ok = ensureFoldersInternal();
            try {
                JSONObject o = new JSONObject();
                o.put("ok", ok);
                o.put("allFiles", MainActivity.this.hasAllFilesAccess());
                o.put("storage", MainActivity.this.hasAnyStoragePermission());
                o.put("mic", MainActivity.this.hasMicPermission());
                o.put("path", "Documents/" + ROOT_NAME);
                return o.toString();
            } catch (Throwable e) {
                return "{\"ok\":" + ok + "}";
            }
        }

        @JavascriptInterface
        public boolean beginSave(String token, String sub, String filename, String mime) {
            if (token == null || token.isEmpty()) return false;
            try {
                String safeToken = token.replaceAll("[^A-Za-z0-9_-]", "");
                File tmp = new File(getCacheDir(), "tf_save_" + safeToken + ".tmp");
                if (tmp.exists()) tmp.delete();
                tmp.createNewFile();
                synchronized (pendingSaves) {
                    PendingSave old = pendingSaves.remove(token);
                    if (old != null && old.tempFile.exists()) old.tempFile.delete();
                    pendingSaves.put(token, new PendingSave(tmp, sanitizeSub(sub), sanitizeFileName(filename), mime));
                }
                return true;
            } catch (Throwable e) {
                return false;
            }
        }

        @JavascriptInterface
        public boolean writeChunk(String token, String base64Chunk) {
            PendingSave ps;
            synchronized (pendingSaves) {
                ps = pendingSaves.get(token);
            }
            if (ps == null || base64Chunk == null) return false;
            try {
                byte[] bytes = Base64.decode(base64Chunk, Base64.DEFAULT);
                try (FileOutputStream out = new FileOutputStream(ps.tempFile, true)) {
                    out.write(bytes);
                }
                return true;
            } catch (Throwable e) {
                return false;
            }
        }

        @JavascriptInterface
        public String finishSave(String token) {
            PendingSave ps;
            synchronized (pendingSaves) {
                ps = pendingSaves.remove(token);
            }
            if (ps == null) {
                return "{\"ok\":false,\"error\":\"Missing pending save\"}";
            }
            try {
                return commitTempFile(ps);
            } catch (Throwable e) {
                try {
                    JSONObject err = new JSONObject();
                    err.put("ok", false);
                    err.put("error", e.getMessage() != null ? e.getMessage() : "Save failed");
                    return err.toString();
                } catch (Throwable ignored) {
                    return "{\"ok\":false,\"error\":\"Save failed\"}";
                }
            } finally {
                try {
                    if (ps.tempFile.exists()) ps.tempFile.delete();
                } catch (Throwable ignored) {
                }
            }
        }

        @JavascriptInterface
        public void abortSave(String token) {
            PendingSave ps;
            synchronized (pendingSaves) {
                ps = pendingSaves.remove(token);
            }
            if (ps != null && ps.tempFile.exists()) {
                try { ps.tempFile.delete(); } catch (Throwable ignored) {}
            }
        }
    }
}
