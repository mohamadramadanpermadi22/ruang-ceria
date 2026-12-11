package id.co.ruangceria.app;

import android.app.Activity;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public class MainActivity extends Activity {
    private WebView webView;
    private volatile String currentScreen = "home";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().setStatusBarColor(0xFFFFF8E9);
        getWindow().setNavigationBarColor(0xFFFFFAF0);
        getWindow().getDecorView().setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            getWindow().setDecorFitsSystemWindows(true);
        }

        webView = new WebView(this);
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setAllowContentAccess(true);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        webView.addJavascriptInterface(new AppBridge(), "RuangCeriaBridge");
        webView.setWebViewClient(new WebViewClient());
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);
        setContentView(webView);
        webView.loadUrl("file:///android_asset/index.html");
    }

    @Override
    public void onBackPressed() {
        if (webView != null && "game".equals(currentScreen)) {
            webView.evaluateJavascript("document.querySelector('#back-button').click()", null);
        } else if (webView != null && "result".equals(currentScreen)) {
            webView.evaluateJavascript("document.querySelector('[data-home]').click()", null);
        } else {
            super.onBackPressed();
        }
    }

    public class AppBridge {
        @JavascriptInterface
        public void setCurrentScreen(String screen) {
            if ("home".equals(screen) || "game".equals(screen) || "result".equals(screen)) {
                currentScreen = screen;
            }
        }
    }
}
