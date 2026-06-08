package com.wifiscanner.history

import android.content.Context
import androidx.room.*
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

@Entity(tableName = "wifi_history")
data class WifiHistoryEntity(
  @PrimaryKey(autoGenerate = true) val id: Int = 0,
  val ssid:            String,
  val bssid:           String,
  val security:        String,
  val connectedAt:     Long,    // timestamp
  val disconnectedAt:  Long? = null,
  val duration:        Long? = null
)

@Dao
interface WifiHistoryDao {
  @Query("SELECT * FROM wifi_history ORDER BY connectedAt DESC LIMIT 50")
  fun getAll(): List<WifiHistoryEntity>

  @Insert(onConflict = OnConflictStrategy.REPLACE)
  fun insert(entry: WifiHistoryEntity)

  @Query("DELETE FROM wifi_history WHERE id = :id")
  fun delete(id: Int)

  @Query("DELETE FROM wifi_history")
  fun clearAll()
}

@Database(entities = [WifiHistoryEntity::class], version = 1)
abstract class WifiDatabase : RoomDatabase() {
  abstract fun historyDao(): WifiHistoryDao
}

class WifiHistoryManager(context: Context) {
  private val db = Room.databaseBuilder(
    context.applicationContext,
    WifiDatabase::class.java,
    "wifi_history_db"
  ).build()

  suspend fun sauvegarder(ssid: String, bssid: String, security: String): Unit =
    withContext(Dispatchers.IO) {
      db.historyDao().insert(
        WifiHistoryEntity(
          ssid        = ssid,
          bssid       = bssid,
          security    = security,
          connectedAt = System.currentTimeMillis()
        )
      )
    }

  suspend fun getHistorique(): List<WifiHistoryEntity> =
    withContext(Dispatchers.IO) { db.historyDao().getAll() }

  suspend fun supprimer(id: Int): Unit =
    withContext(Dispatchers.IO) { db.historyDao().delete(id) }
}