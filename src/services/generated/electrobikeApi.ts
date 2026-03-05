/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

export interface BatteryEstimateList {
  /** ID */
  id?: number;
  /** Статус */
  status?: "draft" | "deleted" | "formed" | "completed" | "rejected";
  /**
   * Название поездки
   * @maxLength 255
   */
  trip_name?: string | null;
  /**
   * Creator username
   * @minLength 1
   */
  creator_username?: string;
  /**
   * Moderator username
   * @minLength 1
   */
  moderator_username?: string | null;
  /**
   * Дата формирования
   * @format date-time
   */
  formed_at?: string | null;
  /**
   * Прогнозируемый расход заряда (мАч)
   * @min -2147483648
   * @max 2147483647
   */
  predicted_consumption?: number | null;
  /** Calculated field */
  calculated_field?: string;
}

export interface BatteryEstimateRidingMode {
  /** Mode id */
  mode_id?: number;
  /**
   * Name
   * @minLength 1
   */
  name?: string;
  /** Average speed */
  average_speed?: number;
  /**
   * Расстояние (км)
   * @min -2147483648
   * @max 2147483647
   */
  distance: number;
  /** Image url */
  image_url?: string;
}

export interface BatteryEstimateDetail {
  /** ID */
  id?: number;
  /** Статус */
  status?: "draft" | "deleted" | "formed" | "completed" | "rejected";
  /**
   * Дата создания
   * @format date-time
   */
  created_at?: string;
  /**
   * Название поездки
   * @maxLength 255
   */
  trip_name?: string | null;
  /**
   * Перепад высот (м)
   * @min -2147483648
   * @max 2147483647
   */
  elevation_change?: number | null;
  /** Прогнозируемый расход заряда (мАч) */
  predicted_consumption?: number | null;
  /**
   * Дата формирования
   * @format date-time
   */
  formed_at?: string | null;
  /**
   * Creator username
   * @minLength 1
   */
  creator_username?: string;
  /**
   * Moderator username
   * @minLength 1
   */
  moderator_username?: string | null;
  riding_modes?: BatteryEstimateRidingMode[];
}

export interface RidingMode {
  /** ID */
  id?: number;
  /**
   * Название
   * @minLength 1
   * @maxLength 100
   */
  name: string;
  /**
   * Описание
   * @minLength 1
   */
  description: string;
  /**
   * Средняя скорость (км/ч)
   * @min -2147483648
   * @max 2147483647
   */
  average_speed: number;
  /**
   * Ключ изображения
   * @maxLength 255
   */
  image_key?: string | null;
  /** Image url */
  image_url?: string;
  /** Статус */
  status?: "active" | "deleted";
  /**
   * Дата создания
   * @format date-time
   */
  created_at?: string;
}

export interface User {
  /** ID */
  id?: number;
  /**
   * Имя пользователя
   * Обязательное поле. Не более 150 символов. Только буквы, цифры и символы @/./+/-/_.
   * @minLength 1
   */
  username?: string;
  /**
   * Адрес электронной почты
   * @format email
   * @maxLength 254
   */
  email?: string;
  /**
   * Имя
   * @maxLength 150
   */
  first_name?: string;
  /**
   * Фамилия
   * @maxLength 150
   */
  last_name?: string;
  /**
   * Дата регистрации
   * @format date-time
   */
  date_joined?: string;
  /**
   * Активный
   * Отметьте, если пользователь должен считаться активным. Уберите эту отметку вместо удаления учётной записи.
   */
  is_active?: boolean;
}

export interface UserRegister {
  /**
   * Имя пользователя
   * Обязательное поле. Не более 150 символов. Только буквы, цифры и символы @/./+/-/_.
   * @minLength 1
   * @maxLength 150
   * @pattern ^[\w.@+-]+$
   */
  username: string;
  /**
   * Адрес электронной почты
   * @format email
   * @maxLength 254
   */
  email?: string;
  /**
   * Password
   * @minLength 8
   */
  password: string;
  /**
   * Имя
   * @maxLength 150
   */
  first_name?: string;
  /**
   * Фамилия
   * @maxLength 150
   */
  last_name?: string;
}

import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  HeadersDefaults,
  ResponseType,
} from "axios";
import axios from "axios";

export type QueryParamsType = Record<string | number, any>;

export interface FullRequestParams
  extends Omit<AxiosRequestConfig, "data" | "params" | "url" | "responseType"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseType;
  /** request body */
  body?: unknown;
}

export type RequestParams = Omit<
  FullRequestParams,
  "body" | "method" | "query" | "path"
>;

export interface ApiConfig<SecurityDataType = unknown>
  extends Omit<AxiosRequestConfig, "data" | "cancelToken"> {
  securityWorker?: (
    securityData: SecurityDataType | null,
  ) => Promise<AxiosRequestConfig | void> | AxiosRequestConfig | void;
  secure?: boolean;
  format?: ResponseType;
}

export enum ContentType {
  Json = "application/json",
  JsonApi = "application/vnd.api+json",
  FormData = "multipart/form-data",
  UrlEncoded = "application/x-www-form-urlencoded",
  Text = "text/plain",
}

export class HttpClient<SecurityDataType = unknown> {
  public instance: AxiosInstance;
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private secure?: boolean;
  private format?: ResponseType;

  constructor({
    securityWorker,
    secure,
    format,
    ...axiosConfig
  }: ApiConfig<SecurityDataType> = {}) {
    this.instance = axios.create({
      ...axiosConfig,
      baseURL: axiosConfig.baseURL || "https://localhost:8443/api",
    });
    this.secure = secure;
    this.format = format;
    this.securityWorker = securityWorker;
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected mergeRequestParams(
    params1: AxiosRequestConfig,
    params2?: AxiosRequestConfig,
  ): AxiosRequestConfig {
    const method = params1.method || (params2 && params2.method);

    return {
      ...this.instance.defaults,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...((method &&
          this.instance.defaults.headers[
            method.toLowerCase() as keyof HeadersDefaults
          ]) ||
          {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected stringifyFormItem(formItem: unknown) {
    if (typeof formItem === "object" && formItem !== null) {
      return JSON.stringify(formItem);
    } else {
      return `${formItem}`;
    }
  }

  protected createFormData(input: Record<string, unknown>): FormData {
    if (input instanceof FormData) {
      return input;
    }
    return Object.keys(input || {}).reduce((formData, key) => {
      const property = input[key];
      const propertyContent: any[] =
        property instanceof Array ? property : [property];

      for (const formItem of propertyContent) {
        const isFileType = formItem instanceof Blob || formItem instanceof File;
        formData.append(
          key,
          isFileType ? formItem : this.stringifyFormItem(formItem),
        );
      }

      return formData;
    }, new FormData());
  }

  public request = async <T = any, _E = any>({
    secure,
    path,
    type,
    query,
    format,
    body,
    ...params
  }: FullRequestParams): Promise<AxiosResponse<T>> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const responseFormat = format || this.format || undefined;

    if (
      type === ContentType.FormData &&
      body &&
      body !== null &&
      typeof body === "object"
    ) {
      body = this.createFormData(body as Record<string, unknown>);
    }

    if (
      type === ContentType.Text &&
      body &&
      body !== null &&
      typeof body !== "string"
    ) {
      body = JSON.stringify(body);
    }

    return this.instance.request({
      ...requestParams,
      headers: {
        ...(requestParams.headers || {}),
        ...(type ? { "Content-Type": type } : {}),
      },
      params: query,
      responseType: responseFormat,
      data: body,
      url: path,
    });
  };
}

/**
 * @title Electrobike API
 * @version v1
 * @license BSD License
 * @termsOfService https://www.google.com/policies/terms/
 * @baseUrl https://localhost:8443/api
 * @contact <contact@electrobike.local>
 *
 * API для оценки разряда аккумулятора электровелосипеда
 */
export class Api<
  SecurityDataType extends unknown,
> extends HttpClient<SecurityDataType> {
  bikeCharge = {
    /**
     * @description Получить список заявок с проверкой авторизации
     *
     * @tags bike-charge
     * @name BikeChargeList
     * @request GET:/bike-charge/
     * @secure
     */
    bikeChargeList: (params: RequestParams = {}) =>
      this.request<BatteryEstimateList[], any>({
        path: `/bike-charge/`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Получить информацию для иконки корзины
     *
     * @tags bike-charge
     * @name BikeChargeCartIcon
     * @request GET:/bike-charge/cart-icon/
     * @secure
     */
    bikeChargeCartIcon: (params: RequestParams = {}) =>
      this.request<BatteryEstimateDetail[], any>({
        path: `/bike-charge/cart-icon/`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Изменить distance в м-м записи
     *
     * @tags bike-charge
     * @name BikeChargeModesUpdate
     * @request PUT:/bike-charge/{bike_charge_id}/modes/{mode_id}/
     * @secure
     */
    bikeChargeModesUpdate: (
      bikeChargeId: string,
      modeId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/bike-charge/${bikeChargeId}/modes/${modeId}/`,
        method: "PUT",
        secure: true,
        ...params,
      }),

    /**
     * @description Удалить услугу из заявки
     *
     * @tags bike-charge
     * @name BikeChargeModesDelete
     * @request DELETE:/bike-charge/{bike_charge_id}/modes/{mode_id}/
     * @secure
     */
    bikeChargeModesDelete: (
      bikeChargeId: string,
      modeId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/bike-charge/${bikeChargeId}/modes/${modeId}/`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Получить детальную информацию о заявке (включая черновики)
     *
     * @tags bike-charge
     * @name BikeChargeRead
     * @request GET:/bike-charge/{id}/
     * @secure
     */
    bikeChargeRead: (id: number, params: RequestParams = {}) =>
      this.request<BatteryEstimateDetail, any>({
        path: `/bike-charge/${id}/`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Логическое удаление заявки создателем
     *
     * @tags bike-charge
     * @name BikeChargeDeleteEstimate
     * @request DELETE:/bike-charge/{id}/delete-bike-charge/
     * @secure
     */
    bikeChargeDeleteEstimate: (id: number, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/bike-charge/${id}/delete-bike-charge/`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Сформировать заявку создателем
     *
     * @tags bike-charge
     * @name BikeChargeForm
     * @request PUT:/bike-charge/{id}/form/
     * @secure
     */
    bikeChargeForm: (
      id: number,
      data: BatteryEstimateDetail,
      params: RequestParams = {},
    ) =>
      this.request<BatteryEstimateDetail, any>({
        path: `/bike-charge/${id}/form/`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Завершить или отклонить заявку модератором
     *
     * @tags bike-charge
     * @name BikeChargeModerate
     * @request PUT:/bike-charge/{id}/moderate/
     * @secure
     */
    bikeChargeModerate: (
      id: number,
      data: {
        /** Статус заявки: completed или rejected */
        status: "completed" | "rejected";
      },
      params: RequestParams = {},
    ) =>
      this.request<BatteryEstimateDetail, void>({
        path: `/bike-charge/${id}/moderate/`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Обновить поля заявки
     *
     * @tags bike-charge
     * @name BikeChargeUpdateEstimate
     * @request PUT:/bike-charge/{id}/update-bike-charge/
     * @secure
     */
    bikeChargeUpdateEstimate: (
      id: number,
      data: BatteryEstimateDetail,
      params: RequestParams = {},
    ) =>
      this.request<BatteryEstimateDetail, any>({
        path: `/bike-charge/${id}/update-bike-charge/`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),
  };
  ridingModes = {
    /**
     * @description ViewSet для режимов езды (услуг)
     *
     * @tags riding-modes
     * @name RidingModesList
     * @request GET:/riding-modes/
     * @secure
     */
    ridingModesList: (params: RequestParams = {}) =>
      this.request<RidingMode[], any>({
        path: `/riding-modes/`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description ViewSet для режимов езды (услуг)
     *
     * @tags riding-modes
     * @name RidingModesCreate
     * @request POST:/riding-modes/
     * @secure
     */
    ridingModesCreate: (data: RidingMode, params: RequestParams = {}) =>
      this.request<RidingMode, any>({
        path: `/riding-modes/`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description ViewSet для режимов езды (услуг)
     *
     * @tags riding-modes
     * @name RidingModesRead
     * @request GET:/riding-modes/{id}/
     * @secure
     */
    ridingModesRead: (id: number, params: RequestParams = {}) =>
      this.request<RidingMode, any>({
        path: `/riding-modes/${id}/`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description ViewSet для режимов езды (услуг)
     *
     * @tags riding-modes
     * @name RidingModesUpdate
     * @request PUT:/riding-modes/{id}/
     * @secure
     */
    ridingModesUpdate: (
      id: number,
      data: RidingMode,
      params: RequestParams = {},
    ) =>
      this.request<RidingMode, any>({
        path: `/riding-modes/${id}/`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Логическое удаление и удаление изображения из Minio
     *
     * @tags riding-modes
     * @name RidingModesDelete
     * @request DELETE:/riding-modes/{id}/
     * @secure
     */
    ridingModesDelete: (id: number, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/riding-modes/${id}/`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Добавить режим езды в заявку-черновик
     *
     * @tags riding-modes
     * @name RidingModesAddToEstimate
     * @request POST:/riding-modes/{id}/add-to-bike-charge/
     * @secure
     */
    ridingModesAddToEstimate: (
      id: number,
      data: RidingMode,
      params: RequestParams = {},
    ) =>
      this.request<RidingMode, any>({
        path: `/riding-modes/${id}/add-to-bike-charge/`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Добавить/заменить изображение режима езды
     *
     * @tags riding-modes
     * @name RidingModesImage
     * @request POST:/riding-modes/{id}/image/
     * @secure
     */
    ridingModesImage: (
      id: number,
      data: {
        /**
         * @minLength 1
         * @maxLength 100
         */
        name: string;
        /** @minLength 1 */
        description: string;
        /**
         * @min -2147483648
         * @max 2147483647
         */
        average_speed: number;
        /** @maxLength 255 */
        image_key?: string | null;
        status?: "active" | "deleted";
      },
      params: RequestParams = {},
    ) =>
      this.request<RidingMode, any>({
        path: `/riding-modes/${id}/image/`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.UrlEncoded,
        format: "json",
        ...params,
      }),
  };
  users = {
    /**
     * @description Получить все активные сессии с логинами пользователей через Lua скрипт
     *
     * @tags users
     * @name UsersActiveSessionsList
     * @request GET:/users/active-sessions/
     * @secure
     */
    usersActiveSessionsList: (params: RequestParams = {}) =>
      this.request<
        {
          count?: number;
          sessions?: {
            session_key?: string;
            username?: string | null;
            user_id?: number | null;
            email?: string | null;
          }[];
        },
        void
      >({
        path: `/users/active-sessions/`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Аутентификация пользователя
     *
     * @tags users
     * @name UsersLoginCreate
     * @request POST:/users/login/
     * @secure
     */
    usersLoginCreate: (
      data: {
        /** Имя пользователя */
        username: string;
        /** Пароль */
        password: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<User, void>({
        path: `/users/login/`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Деавторизация пользователя
     *
     * @tags users
     * @name UsersLogoutCreate
     * @request POST:/users/logout/
     * @secure
     */
    usersLogoutCreate: (params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/users/logout/`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * @description Получить или обновить информацию о текущем пользователе (личный кабинет)
     *
     * @tags users
     * @name UsersMeList
     * @request GET:/users/me/
     * @secure
     */
    usersMeList: (params: RequestParams = {}) =>
      this.request<User, void>({
        path: `/users/me/`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Получить или обновить информацию о текущем пользователе (личный кабинет)
     *
     * @tags users
     * @name UsersMeUpdate
     * @request PUT:/users/me/
     * @secure
     */
    usersMeUpdate: (data: User, params: RequestParams = {}) =>
      this.request<User, void>({
        path: `/users/me/`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Регистрация нового пользователя
     *
     * @tags users
     * @name UsersRegisterCreate
     * @request POST:/users/register/
     * @secure
     */
    usersRegisterCreate: (data: UserRegister, params: RequestParams = {}) =>
      this.request<User, void>({
        path: `/users/register/`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),
  };
}
