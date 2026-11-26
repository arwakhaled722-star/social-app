
import { RedisCacheProvider as RedisCacheProviderClass } from "../../pkg/cache/redis";
import { env } from "../config/env";

export const cacheProvider = new RedisCacheProviderClass({
    host: env.redis.host,
    port: env.redis.PORT,
    password: env.redis.password || ''
});
