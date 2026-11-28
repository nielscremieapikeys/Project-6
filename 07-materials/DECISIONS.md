# DECISIONS

128 R1: explicit per-draw semantic opt-in only; retain legacy buffer and tone. Conservative fail-closed fallback for mixed/unknown draws and debug modes. Linear PBR test values per issue #9. CPU approximation for comparison only, no renderer integration or final lock.

R2: keep R1 revision intact, add explicit caller-owned registry gate. No production registry created. GLES test shader is isolated derivative, never replaces shared baseline.

R3: preserve 128 reviewed snapshot unchanged; read-only active/candidate geometry comparisons, no variant choice or production integration. User approval and technical release are distinct.

R4: separate 129 black_paint descriptor with trusted black-paint zone; keep all 128 source bytes and legacy shader unchanged. No assignment based on dark color or tone alone. No 130.

R5: separate 130 opt-in windshield-preview binding; keep both 044 variants and existing 128/129 source bytes. Display alpha only, no physical transmission claim; opaque first, one-sided depth-tested transparent pass without depth writes. Separate review registry, no production integration.
