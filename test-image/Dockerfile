FROM alpine:3.21

RUN apk add --no-cache bash curl

COPY run-tests.sh /run-tests.sh

RUN chmod +x /run-tests.sh

ENTRYPOINT ["/run-tests.sh"]