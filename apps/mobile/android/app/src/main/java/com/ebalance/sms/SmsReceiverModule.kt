package com.ebalance.sms

import android.content.Context
import android.content.IntentFilter
import android.provider.Telephony
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.modules.core.DeviceEventManagerModule

private const val EVENT_NAME = "EBALANCE_SMS_RECEIVED"

/**
 * Exposes start/stop control over a dynamically-registered SMS receiver to
 * JS. The receiver is registered at runtime (startListening), not declared
 * statically in the manifest, so the always-listening surface stays tied to
 * the JS lifecycle (opt-in feature toggle) rather than firing for every
 * user regardless of whether they ever touched the SMS feature — friendlier
 * to battery and to Play Store review of the SMS/Call Log permission group.
 */
class SmsReceiverModule(reactContext: ReactApplicationContext) :
  ReactContextBaseJavaModule(reactContext) {

  private var receiver: SmsBroadcastReceiver? = null

  override fun getName(): String = "SmsReceiverModule"

  private fun emitSmsEvent(sender: String, body: String, timestampMs: Long) {
    val params = Arguments.createMap().apply {
      putString("sender", sender)
      putString("body", body)
      putDouble("timestampMs", timestampMs.toDouble())
    }
    reactApplicationContext
      .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
      .emit(EVENT_NAME, params)
  }

  @ReactMethod
  fun startListening(promise: Promise) {
    try {
      if (receiver == null) {
        receiver = SmsBroadcastReceiver { sender, body, timestampMs ->
          emitSmsEvent(sender, body, timestampMs)
        }
        val filter = IntentFilter(Telephony.Sms.Intents.SMS_RECEIVED_ACTION)
        if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.TIRAMISU) {
          reactApplicationContext.registerReceiver(receiver, filter, Context.RECEIVER_EXPORTED)
        } else {
          reactApplicationContext.registerReceiver(receiver, filter)
        }
      }
      promise.resolve(null)
    } catch (e: Exception) {
      promise.reject("SMS_LISTEN_ERROR", e)
    }
  }

  @ReactMethod
  fun stopListening(promise: Promise) {
    try {
      receiver?.let { reactApplicationContext.unregisterReceiver(it) }
      receiver = null
      promise.resolve(null)
    } catch (e: Exception) {
      promise.reject("SMS_UNLISTEN_ERROR", e)
    }
  }

  @ReactMethod
  fun getInitialSms(promise: Promise) {
    // Cold-start-via-SMS-notification-tap is a stretch feature — not wired
    // for MVP, but the JS side already handles a null result gracefully.
    promise.resolve(null)
  }

  // Required by NativeEventEmitter's constructor when it wraps a specific
  // native module, even though emission actually goes through the global
  // RCTDeviceEventEmitter above.
  @ReactMethod
  fun addListener(eventName: String) {}

  @ReactMethod
  fun removeListeners(count: Int) {}
}
