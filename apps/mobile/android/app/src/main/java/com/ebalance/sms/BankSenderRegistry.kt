package com.ebalance.sms

import android.content.Context
import org.json.JSONObject
import java.io.BufferedReader
import java.io.InputStreamReader

/**
 * Loads the known-bank-sender allowlist from a bundled asset (rather than
 * hardcoding it in Kotlin) so the list can be refreshed via remote config
 * later without a full app store release. Filtering happens here, natively,
 * before anything ever reaches the JS bridge — SMS_RECEIVED fires whether
 * or not JS is running, and non-bank SMS content should never cross the
 * bridge at all.
 */
object BankSenderRegistry {
  @Volatile private var cachedSenders: List<String>? = null

  private fun loadSenders(context: Context): List<String> {
    cachedSenders?.let { return it }
    synchronized(this) {
      cachedSenders?.let { return it }
      val senders = try {
        val inputStream = context.assets.open("bank_senders.json")
        val text = BufferedReader(InputStreamReader(inputStream)).use { it.readText() }
        val json = JSONObject(text)
        val array = json.getJSONArray("senders")
        (0 until array.length()).map { array.getString(it).lowercase() }
      } catch (e: Exception) {
        emptyList()
      }
      cachedSenders = senders
      return senders
    }
  }

  fun isKnownBankSender(context: Context, sender: String?): Boolean {
    if (sender.isNullOrBlank()) return false
    val normalized = sender.lowercase()
    return loadSenders(context).any { normalized.contains(it) }
  }
}
