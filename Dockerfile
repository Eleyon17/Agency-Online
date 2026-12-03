FROM python:3.12-slim

LABEL org.opencontainers.image.source="https://github.com/Eleyon17/Agency-Online"
LABEL org.opencontainers.image.description="Triangle Agency Interactive A.R.C. Dossier & GM Console"

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    HOST=0.0.0.0 \
    PORT=8080 \
    TA_DB_PATH=/data/triangle_agency.db

WORKDIR /app

# Create non-root runtime user and persistent data mount point
RUN useradd --create-home --shell /usr/sbin/nologin appuser \
    && mkdir -p /data \
    && chown -R appuser:appuser /app /data

COPY --chown=appuser:appuser index.html styles.css app.js data.js \
     playwall_a_e.js playwall_f_l.js playwall_m_r.js playwall_s_z.js \
     urgency_cage.jpg rolling_quick_reference.jpg manifest.webmanifest sw.js server.py ./
COPY --chown=appuser:appuser icons ./icons

USER appuser

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD python -c "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8080/api/health', timeout=3)" || exit 1

CMD ["python", "-u", "server.py"]
