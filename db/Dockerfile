FROM postgres:15
ENV POSTGRES_DB=myappdb
ENV POSTGRES_USER=postgres
ENV POSTGRES_PASSWORD=password
COPY init.sql /docker-entrypoint-initdb.d/
