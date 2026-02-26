<template>
    <view class="screen-full flex-col-center">
        <image class="w-200rpx h-200rpx mx-auto mb-50rpx" src="/static/logo.png" />
        <view class="w-full flex-center mb-[25rpx]">
            <text class="w-[500rpx] fs-32 fw-700 text-center" @click="onClick">{{ title }}</text>
        </view>
    </view>
</template>

<script setup lang="ts">
    const title = ref('hello world')

    const onClick = () => {
        console.log('title', title.value)
    }
</script>

<style lang="scss" scoped>
    .content {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
    }

    .logo {
        width: 200rpx;
        height: 200rpx;
        margin: 200rpx auto 50rpx;
    }

    .text-area {
        display: flex;
        justify-content: center;
    }

    .title {
        font-size: 36rpx;
        color: #8f8f94;
    }
</style>
