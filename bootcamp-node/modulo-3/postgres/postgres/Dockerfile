FROM postgres:11.8
ENV POSTGRES_PASSWORD=igti
ENV POSTGRES_USER=postgres
ENV POSTGRES_DB=store
COPY scripts/* /docker-entrypoint-initdb.d/
