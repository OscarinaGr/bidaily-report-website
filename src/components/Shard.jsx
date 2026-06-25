import styles from './Shards.module.css'

export function Shards() {
    return (<div className={styles.shardy}>
        <div className={`${styles.shard} ${styles.shard1}`} />
        <div className={`${styles.shard} ${styles.shard2}`} />
        <div className={`${styles.shard} ${styles.shard3}`} />
        <div className={`${styles.shard} ${styles.shard4}`} />
        <div className={`${styles.shard} ${styles.shard5}`} />
        <div className={`${styles.shard} ${styles.shard6}`} />
    </div>)
}