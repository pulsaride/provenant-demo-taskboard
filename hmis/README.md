# hmis: a Java EE hospital system to Spring Boot 4.1 and Angular

[`demo/provenant-hmis-demo.mp4`](demo/provenant-hmis-demo.mp4) (2 min 44 s) shows Provenant modernizing a large, real Java EE application. It is an open-source hospital information system in production use, built on JSF 2.3, PrimeFaces 14, EJB, JPA (EclipseLink) and MariaDB.

**The application:** [hmislk/hmis](https://github.com/hmislk/hmis), `development` branch at commit `0ad17d83` (GNU GPL v3). It is vendored unchanged in [`legacy/`](legacy) with its `LICENSE`. [`generated/`](generated) is what Provenant `0.1.0+788ab0ed7` emitted from it, with nothing edited by hand. The output is Spring Boot 4.1.2 on Java 25 in a hexagonal layout (domain, application, adapters), plus an Angular front end. Because it is derived from GPL-3.0 code, the generated code is distributed under the same licence.

## What the video shows

1. **Legacy.** The repository tree: 2,468 Java files and 4,058 JSF pages.
2. **Compile, twice.** `modernizer emit ... --profile hexagonal` run twice on the same input. Each run takes about 49 minutes, so the waiting is compressed on screen. The two output trees have the same sha256 and `diff -rq` prints nothing.
3. **Generated code.** The hexagonal tree, one generated REST endpoint with its provenance comment, and the counted `TODO(kind: reason)` markers.
4. **Build.** `mvn -o package` with tests (9 run, 0 failures) and `tsc --strict` with 0 errors.
5. **Boot.** Spring Boot starts on a copy of the legacy MariaDB database with `ddl-auto=validate`. No table is renamed.
6. **Login.** The legacy login, reproduced on the server.
7. **Registration.** A patient is registered through the generated Angular screen, and the row is then shown in the legacy database.
8. **Closing card,** with the numbers measured on this run.

## Numbers in the video, and how they were counted

| Number | Value | How counted |
|---|---|---|
| Legacy Java files, JSF pages, JPA entities | 2,468, 4,058, 329 | `find`/`grep` on `legacy/src` |
| Emitted Java files | 2,911 | `find generated/src/main/java -name '*.java'` |
| REST controllers | 535 | classes annotated `@RestController` |
| Endpoints | 6,881 | HTTP operations in `generated/openapi.yaml` |
| Angular components | 4,034 | `*.component.ts` under `generated/frontend/src/app` |
| `TODO(` markers | 9,672 in Java, 102,402 in Angular | literal `TODO(` in the sources |
| Counted losses | 127,584 | the emit report's not-carried count (it counts markers, which do not map one to one onto the literal `TODO(` strings) |
| javac, tsc | 0 errors, 0 errors | `mvn -o package` with tests, `tsc --strict` |
| Determinism | byte-identical | two emissions of the same input |

## What the demo does not show, and what is not done

- **Scope:** only login and patient registration are shown. OPD billing, pharmacy and lab are not shown.
- **UI:** the generated screens are the raw compiler output and are close to unstyled. Many legacy texts are not carried yet. Each one is a counted `TODO` marker in the generated source.
- **Privileges:** the legacy login and privilege rules are reproduced on the server. In the cases measured, a user with fewer privileges is refused exactly where the legacy refuses. The client does not yet hide what the legacy hides, so a user sees more buttons than in the legacy, and the server refuses those actions.
- **Unproven behaviour:** what could not be proven is not guessed. It is isolated or counted. Some losses are known not to be counted yet, so no completeness is claimed.

The guarantee is tiered, not absolute.

## Reproduce

```sh
# the engine reads the legacy runtime libraries from an attestation file; use a copy of legacy/
cp -a legacy hmis && mkdir hmis/.provenant && cp demo/war-libs.lock hmis/.provenant/

modernizer emit hmis out-a com.divudi rh rh --profile hexagonal --target-line boot-4.1
modernizer emit hmis out-b com.divudi rh rh --profile hexagonal --target-line boot-4.1
diff -rq out-a out-b && echo identical
cd out-a && mvn -o package          # JDK 25, tests included
```

The large reports in `generated/` (`modernization-contract.json`, `.modernizer/verification*.json`) are gzipped to stay under GitHub's file size limit.

Provenant itself is a separate product and is not part of this repository. `demo/provenant-logo.svg` and `demo/provenant-logo.png` are the corner mark used in the video. Back to the [index](../README.md).
