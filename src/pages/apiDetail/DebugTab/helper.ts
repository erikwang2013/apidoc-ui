import { ConfigGlobalParams } from '/@/api/globalApi/types'
import { ObjectType } from '/#/index'
import { paramTypeKeys, ParamTypeEnum } from '/@/enums/requestParamTypeEnum'
import { FeConfig } from '/@/store/modules/app/types'
import { AxiosRequestHeaders } from 'axios'

/**
 * 合并全局参数
 * @param json
 * @param globalParams
 * @param feConfig
 * @param appKey
 * @returns
 */
export const mergeGlobalParams = (
  json: ObjectType<AxiosRequestHeaders>,
  globalParams: ConfigGlobalParams,
  feConfig: FeConfig,
  appKey: string,
) => {
  paramTypeKeys.forEach((key) => {
    const target: any = json[key]
    if (!target || !(globalParams && globalParams[key] && globalParams[key]?.length)) {
      return
    }
    const isFormData = typeof FormData !== 'undefined' && target instanceof FormData
    globalParams[key]?.forEach((item) => {
      if (
        !item.name ||
        !item.value ||
        (item.appKey && item.appKey !== 'all' && item.appKey !== appKey)
      ) {
        return
      }
      const value =
        feConfig.HTTP.ENCODEURICOMPONENT !== false && key != ParamTypeEnum.BODY
          ? encodeURIComponent(item.value)
          : item.value
      if (isFormData) {
        if (!target.has(item.name)) target.append(item.name, value)
        return
      }
      if (
        !target[item.name] &&
        target[item.name] != 0 &&
        typeof target[item.name] != 'boolean'
      ) {
        target[item.name] = value
      }
    })
  })
  return json
}
