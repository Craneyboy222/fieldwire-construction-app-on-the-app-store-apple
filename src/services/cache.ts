import Redis from 'ioredis';

const redis = new Redis();

export const cacheMiddleware = (req, res, next) => {
  const key = req.originalUrl;
  redis.get(key, (err, data) => {
    if (err) throw err;
    if (data !== null) {
      res.send(JSON.parse(data));
    } else {
      res.originalSend = res.send;
      res.send = (body) => {
        redis.setex(key, 3600, JSON.stringify(body));
        res.originalSend(body);
      };
      next();
    }
  });
};