FROM nodered/node-red:latest

COPY --chown=node-red:node-red package.json /data/package.json
RUN cd /data && npm install --no-update-notifier --no-fund --omit=dev --ignore-scripts

COPY --chown=node-red:node-red settings.js /data/settings.js
COPY --chown=node-red:node-red flows.json /data/flows.json
