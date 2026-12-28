<template>
  <div class="error-box">
    <div class="error-status">
      <div><WarningOutlined /></div>
      <div>{{ status }}</div>
    </div>
    <div>
      <p>Url: {{ error.config && error.config.baseURL }}{{ error.config && error.config.url }}</p>
    </div>
    <iframe v-if="errorIframeUrl" :src="errorIframeUrl" class="error-iframe"></iframe>
    <div v-else class="error-message">{{ message }}</div>
  </div>
</template>

<script lang="ts" setup>
  import { WarningOutlined } from '@ant-design/icons-vue'
  import { AxiosError } from 'axios'
  import { buildErrorIframeUrl } from './helper'

  const props = withDefaults(
    defineProps<{
      error: AxiosError<any>
    }>(),
    {},
  )

  const message = computed(() => {
    const error = props.error
    if (error.response && error.response.data) {
      if (error.response.data.message) {
        return error.response.data.message
      }
      if (error.response.data.msg) {
        return error.response.data.msg
      }
    }
    return error.message
  })
  const status = computed(() => {
    const error = props.error
    return error.response && error.response.status ? error.response.status : 500
  })
  const errorIframeUrl = computed(() => buildErrorIframeUrl(props.error))
</script>
<style lang="less" scoped>
  .error-box {
    padding: 50px 100px 0 50px;
    text-align: center;
    .error-status {
      font-size: 50px;
      color: @error-color;
    }
    .error-message {
      font-size: 16px;
      padding: 10px;
      background: #282c34;
      border-radius: 6px;
      color: #ddd;
      margin-bottom: 20px;
    }
    .error-iframe {
      width: 100%;
      height: calc(100vh - 300px);
      border: none;
    }
  }
</style>
