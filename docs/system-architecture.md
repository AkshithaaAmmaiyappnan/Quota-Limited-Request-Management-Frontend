
flowchart TD
    U[USER] --> F[React Frontend]
    A[ADMIN] --> F

    F --> API[Express REST API]

    API --> AUTH[Authentication Middleware]
    AUTH --> ROLE[Role-Based Access Middleware]

    ROLE --> AR[Auth Routes]
    ROLE --> RR[Request Routes]
    ROLE --> ADR[Admin Routes]

    AR --> AS[Auth Service]
    RR --> RS[Request Service]
    ADR --> ADS[Admin Service]

    AS --> M[MongoDB Models]
    RS --> M
    ADS --> M

    M --> DB[(MongoDB Atlas)]

    F -.-> V[Vercel Deployment]
    API -.-> R[Render Deployment]
