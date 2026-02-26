<script setup lang="ts">
    onLaunch(() => {
        console.log('App Launch')
    })

    onShow(() => {
        console.log('App Show')
    })

    onHide(() => {
        console.log('App Hide')
    })
</script>

<style lang="scss">
    .app {
        font-family: Avenir, Helvetica, Arial, sans-serif;
        text-align: center;
        color: #2c3e50;
    }
</style>
