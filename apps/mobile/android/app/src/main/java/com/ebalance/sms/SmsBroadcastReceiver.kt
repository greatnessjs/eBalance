package com.ebalance.sms

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.provider.Telephony

class SmsBroadcastReceiver(
  private val onBankSmsReceived: (sender: String, body: String, timestampMs: Long) -> Unit
) : BroadcastReceiver() {

  override fun onReceive(context: Context, intent: Intent) {
    if (intent.action != Telephony.Sms.Intents.SMS_RECEIVED_ACTION) return

    val messages = Telephony.Sms.Intents.getMessagesFromIntent(intent)
    // A single SMS_RECEIVED broadcast can bundle multiple PDU segments for
    // one long message — group by sender and concatenate bodies in order
    // rather than treating each segment as its own transaction alert.
    val bySender = messages.groupBy { it.originatingAddress ?: "" }

    bySender.forEach { (sender, parts) ->
      if (sender.isBlank() || !BankSenderRegistry.isKnownBankSender(context, sender)) return@forEach
      val body = parts.joinToString(separator = "") { it.messageBody ?: "" }
      val timestamp = parts.firstOrNull()?.timestampMillis ?: System.currentTimeMillis()
      onBankSmsReceived(sender, body, timestamp)
    }
  }
}
