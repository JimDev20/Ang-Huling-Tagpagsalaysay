package io.github.jimdev20.gabo;

import android.app.Activity;
import android.os.Bundle;
import android.util.Log;
import android.view.View;
import android.view.WindowManager;
import android.webkit.*;
import java.io.IOException;
import java.io.InputStream;

/** Full-screen window for the game. Every file comes from inside the app, never from the internet. */
public class MainActivity extends Activity {
  // a reserved name that never exists online; saved games belong to this address, so do not change it
  static final String HOME = "https://appassets.androidplatform.net/game/";
  // back closes the Bag or the map first; otherwise it saves and leaves the game running in the background
  static final String BACK = "(function(){try{var o=function(s){var e=document.querySelector(s);return e&&e.getClientRects().length>0};"
      + "if(o('#bagp')){closeBag();return 1}if(o('#mw')){closeMap();return 1}if(mode!='title')save()}catch(e){}return 0})()";
  WebView web;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    web = new WebView(this);
    web.setBackgroundColor(0xff123c40);
    web.setOverScrollMode(View.OVER_SCROLL_NEVER);
    web.setLongClickable(true);
    web.setOnLongClickListener(v -> true);
    web.setHapticFeedbackEnabled(false);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setAllowFileAccess(false);
    s.setAllowContentAccess(false);
    s.setTextZoom(100);
    web.setWebChromeClient(new WebChromeClient() {
      @Override public boolean onConsoleMessage(ConsoleMessage m) {
        if (m.messageLevel() == ConsoleMessage.MessageLevel.ERROR) Log.e("GABO", "ERROR " + m.message() + " @" + m.sourceId() + ":" + m.lineNumber());
        return true;
      }
    });
    web.setWebViewClient(new WebViewClient() {
      @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) { return open(r.getUrl().toString()); }
      @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { return !r.getUrl().toString().startsWith(HOME); }
      @Override public void onPageFinished(WebView v, String url) {
        v.evaluateJavascript("(function(){try{touch=true;setTouch();return 'three '+THREE.REVISION+' mode '+mode+' picture '+ren.domElement.width+'x'+ren.domElement.height+' font '+document.fonts.check('20px \"Lilita One\"')+' touch '+('ontouchstart' in window)}catch(e){return 'FAILED '+e}})()", x -> Log.i("GABO", "READY " + x));
      }
      @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { Log.e("GABO", "ERROR renderer gone"); recreate(); return true; }
    });
    setContentView(web);
    full();
    web.loadUrl(HOME + "index.html");
  }

  WebResourceResponse open(String url) {
    if (url.startsWith(HOME)) {
      String p = url.substring(HOME.length()).split("[?#]")[0];
      try {
        InputStream in = getAssets().open("game/" + p);
        String t = p.endsWith(".js") ? "text/javascript" : p.endsWith(".css") ? "text/css" : p.endsWith(".ttf") ? "font/ttf" : "text/html";
        return new WebResourceResponse(t, p.endsWith(".ttf") ? null : "utf-8", in);
      } catch (IOException e) { if (!p.equals("favicon.ico")) Log.e("GABO", "ERROR missing " + p); }
    }
    return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", null, new java.io.ByteArrayInputStream(new byte[0]));
  }

  @SuppressWarnings("deprecation") void full() {
    getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
        | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
  }

  @Override public void onWindowFocusChanged(boolean on) { super.onWindowFocusChanged(on); if (on) full(); }
  @Override protected void onPause() { web.evaluateJavascript("try{if(mode!='title')save()}catch(e){}", null); web.onPause(); super.onPause(); }
  @Override protected void onResume() { super.onResume(); web.onResume(); }
  @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }
  @SuppressWarnings("deprecation") @Override public void onBackPressed() { web.evaluateJavascript(BACK, x -> { if (!"1".equals(x)) moveTaskToBack(true); }); }
}
