# Security And Clinical Governance

## Current MVP Controls

- JWT-based auth endpoints.
- Password hashing with bcrypt.
- Server-side OpenAI credential handling.
- Confidence thresholds for human validation.
- Emergency thresholding and alert generation.
- Audit log writes for prediction and simulation calls.
- Explicit clinical decision support disclaimer.

## Production Requirements

- Enforce auth and authorization on every patient route.
- Add tenant isolation, RBAC, and least-privilege service accounts.
- Encrypt PHI at rest and in transit.
- Use managed secrets and key rotation.
- Add audit immutability and export controls.
- Add model cards, dataset lineage, bias review, and clinical validation.
- Redact PHI from logs, prompts, traces, and analytics.
- Add consent management and data retention policies.
- Conduct HIPAA, SOC 2, ISO 27001, and local regulatory readiness reviews where applicable.

## AI Safety

- Keep AI outputs advisory.
- Require human-in-the-loop review for high acuity.
- Block autonomous treatment recommendations above unsafe thresholds.
- Log model inputs, version, confidence, and decision rationale.
- Calibrate model probabilities before clinical trials.
- Add escalation protocols for low-confidence or out-of-distribution inputs.

