package com.safariatlas.tanzania;

import android.Manifest;
import android.content.Context;
import android.content.pm.PackageManager;
import android.location.Location;
import android.location.LocationListener;
import android.location.LocationManager;
import android.os.Handler;
import android.os.Looper;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;

import java.util.concurrent.atomic.AtomicBoolean;

/**
 * Minimal geolocation plugin for Tanzania Safari Atlas.
 *
 * Written in-project instead of using @capacitor/geolocation: the published 9.0.1
 * plugin's dependency chain (io.ionic.libs:iongeolocation-android and friends)
 * declares minCompileSdk=37, but no android-37 platform exists and this project
 * builds with AGP 8.13 (max compileSdk 36). This plugin uses only the long-stable
 * android.location APIs, needs no extra dependencies, and requests the location
 * permission itself. JS calls Capacitor.Plugins.SafariGeo.getCurrentPosition().
 */
@CapacitorPlugin(
    name = "SafariGeo",
    permissions = @Permission(
        strings = { Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION },
        alias = "location"
    )
)
public class SafariGeoPlugin extends Plugin {

    private static final long FIX_TIMEOUT_MS = 20000;
    private static final long LAST_KNOWN_MAX_AGE_MS = 5 * 60 * 1000;

    @PluginMethod
    public void getCurrentPosition(PluginCall call) {
        if (!hasLocationPermission()) {
            requestPermissionForAlias("location", call, "onLocationPermission");
            return;
        }
        fetchPosition(call);
    }

    @PermissionCallback
    private void onLocationPermission(PluginCall call) {
        if (!hasLocationPermission()) {
            call.reject("Location permission denied");
            return;
        }
        fetchPosition(call);
    }

    private boolean hasLocationPermission() {
        Context ctx = getContext();
        return ctx.checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED
            || ctx.checkSelfPermission(Manifest.permission.ACCESS_COARSE_LOCATION) == PackageManager.PERMISSION_GRANTED;
    }

    private void fetchPosition(final PluginCall call) {
        try {
            final LocationManager lm = (LocationManager) getContext().getSystemService(Context.LOCATION_SERVICE);
            if (lm == null) {
                call.reject("Location service unavailable");
                return;
            }

            Location best = null;
            for (String provider : lm.getProviders(true)) {
                try {
                    Location l = lm.getLastKnownLocation(provider);
                    if (l != null && (best == null || l.getTime() > best.getTime())) {
                        best = l;
                    }
                } catch (SecurityException ignored) {
                    // provider not permitted — try the next one
                }
            }
            final Location lastKnown = best;
            if (lastKnown != null && System.currentTimeMillis() - lastKnown.getTime() < LAST_KNOWN_MAX_AGE_MS) {
                resolvePosition(call, lastKnown);
                return;
            }

            final AtomicBoolean done = new AtomicBoolean(false);
            final Handler handler = new Handler(Looper.getMainLooper());
            final LocationListener listener = new LocationListener() {
                @Override
                public void onLocationChanged(Location location) {
                    if (done.compareAndSet(false, true)) {
                        handler.removeCallbacksAndMessages(null);
                        resolvePosition(call, location);
                    }
                }
            };
            handler.postDelayed(new Runnable() {
                @Override
                public void run() {
                    if (done.compareAndSet(false, true)) {
                        try {
                            lm.removeUpdates(listener);
                        } catch (SecurityException ignored) {
                        }
                        if (lastKnown != null) {
                            resolvePosition(call, lastKnown);
                        } else {
                            call.reject("Location timeout — is GPS enabled?");
                        }
                    }
                }
            }, FIX_TIMEOUT_MS);

            boolean requested = false;
            try {
                if (lm.isProviderEnabled(LocationManager.GPS_PROVIDER)) {
                    lm.requestSingleUpdate(LocationManager.GPS_PROVIDER, listener, Looper.getMainLooper());
                    requested = true;
                }
                if (lm.isProviderEnabled(LocationManager.NETWORK_PROVIDER)) {
                    lm.requestSingleUpdate(LocationManager.NETWORK_PROVIDER, listener, Looper.getMainLooper());
                    requested = true;
                }
            } catch (SecurityException e) {
                call.reject("Location permission denied");
                return;
            }
            if (!requested) {
                handler.removeCallbacksAndMessages(null);
                if (lastKnown != null) {
                    resolvePosition(call, lastKnown);
                } else {
                    call.reject("No location provider enabled");
                }
            }
        } catch (SecurityException e) {
            call.reject("Location permission denied");
        } catch (Exception e) {
            call.reject("Location error: " + e.getMessage());
        }
    }

    private void resolvePosition(PluginCall call, Location l) {
        JSObject coords = new JSObject();
        coords.put("latitude", l.getLatitude());
        coords.put("longitude", l.getLongitude());
        coords.put("accuracy", l.getAccuracy());
        JSObject ret = new JSObject();
        ret.put("coords", coords);
        ret.put("timestamp", l.getTime());
        call.resolve(ret);
    }
}
