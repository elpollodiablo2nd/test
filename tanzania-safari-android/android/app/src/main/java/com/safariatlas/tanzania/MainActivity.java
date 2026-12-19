package com.safariatlas.tanzania;

import android.os.Bundle;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(SafariGeoPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
