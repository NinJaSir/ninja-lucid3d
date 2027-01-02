#!/usr/bin/env python3
"""
ninja-lucid3d Exhibit Validator (v4.5.0 Empirical Gate Edition)
Validates modular architecture, non-empty implementations, comment- and
string-stripped executable checks, unique verified source URLs/quotes,
GLB binary Draco compression & triangle/size budgets, surface variation, PMREM sigma hygiene,
and genuine interactivity & GLB hybrid diagnostic signals.

Includes `--self-test` adversarial regression checks against empty modules,
comment-only keyword stuffing, string-literal stuffing, duplicate step IDs,
whitespace quotes, uncompressed/oversized GLBs, PMREM sigma clipping, and
invalid paths.
"""
from __future__ import annotations

import json
import pathlib
import re
import struct
import sys
import tempfile

REQUIRED_CORE_SUFFIXES = [
    "Types.ts",
    "Specs.ts",
    "Materials.ts",
    "Geometry.ts",
    "CinemaWorld.ts",
    "CinemaStudio.tsx",
    "Cinema.css",
]

ENVIRONMENT_SUFFIXES = (
    "Environment.ts",
    "WorldEnv.ts",
    "Scene.ts",
    "Terrain.ts",
    "Space.ts",
    "Stage.ts",
    "Backdrop.ts",
    "Enclosure.ts",
    "Architecture.ts",
    "Room.ts",
    "Lab.ts",
    "Hangar.ts",
    "Cleanroom.ts",
)

MIN_CORE_CODE_CHARS = 40
GLB_DRACO_WARN_BYTES = 800 * 1024       # Warn if > 800 KiB without Draco/Meshopt
GLB_MAX_BYTES = 3 * 1024 * 1024         # Hard error if > 3.0 MiB
GLB_MAX_TRIS_WARN = 90_000              # Warn if single GLB exceeds 90k tris
PMREM_MAX_SIGMA = 0.04                  # Three.js PMREMGenerator clips above 0.04 rad


def strip_comments(src: str) -> str:
    """Strip /* ... */ and // ... comments while preserving http(s):// URLs inside strings."""
    pattern = re.compile(
        r"""(?P<str>'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`)|(?P<ml>/\*[\s\S]*?\*/)|(?P<sl>//[^\n]*)"""
    )
    return pattern.sub(lambda m: m.group("str") or "", src)


def strip_comments_and_strings(src: str) -> str:
    """Strip comments AND quoted string literals so string-stuffing cannot forge code signals."""
    pattern = re.compile(
        r"""'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`|/\*[\s\S]*?\*/|//[^\n]*"""
    )
    return pattern.sub(" ", src)


def lacks_surface_variation(code: str) -> bool:
    """Conservative module-level hint. Input excludes comments and strings."""
    if re.search(r"\bnew\s+(?:\w+\.)*(?:CanvasTexture|DataTexture|ShaderMaterial)\s*\(", code):
        return False
    # Match map properties, including shorthand, without counting Array.map(...).
    if re.search(r"[,{.]\s*(?:roughnessMap|normalMap|bumpMap|aoMap|map)\s*"
                 r"(?=[:,}=])(?![:=]\s*(?:null|undefined)\b)", code):
        return False
    constructors = re.finditer(
        r"(?:(\w+)\s*=\s*)?\bnew\s+(?:\w+\.)*Mesh(Standard|Physical)Material\s*\(", code
    )
    for match in constructors:
        name, kind = match.groups()
        if kind == "Standard":
            return True
        # Scope transmission to this instance so a transparent surface cannot mask an opaque one.
        depth = 1
        end = match.end()
        while depth and end < len(code):
            depth += (code[end] == "(") - (code[end] == ")")
            end += 1
        options = code[match.end():end]
        transmission = r"\s*(?!(?:0+\.?0*|\.0+|null|undefined)\s*(?:[,};)]|$))[\w.]"
        if re.search(r"\btransmission\s*:" + transmission, options):
            continue
        if re.search(r"[{,]\s*transmission\s*[,}]", options):
            continue
        if name and re.search(rf"\b{re.escape(name)}\.transmission\s*=" + transmission, code):
            continue
        return True
    return False


def inspect_glb(glb_path: pathlib.Path) -> dict[str, int | bool | str]:
    """Read GLB header & JSON chunk without external dependencies."""
    raw = glb_path.read_bytes()
    size = len(raw)
    info: dict[str, int | bool | str] = {
        "name": glb_path.name,
        "bytes": size,
        "valid": False,
        "compressed": False,
        "tris": 0,
        "meshes": 0,
    }
    if size < 20 or raw[:4] != b"glTF":
        return info
    chunk_len, chunk_type = struct.unpack_from("<II", raw, 12)
    if chunk_type != 0x4E4F534A or 20 + chunk_len > size:
        return info
    try:
        gltf = json.loads(raw[20 : 20 + chunk_len].decode("utf-8", errors="ignore"))
    except Exception:
        return info

    exts = set(gltf.get("extensionsUsed") or []) | set(gltf.get("extensionsRequired") or [])
    compressed = bool(exts & {"KHR_draco_mesh_compression", "EXT_meshopt_compression"})
    accessors = gltf.get("accessors") or []
    meshes = gltf.get("meshes") or []
    tris = 0
    for mesh in meshes:
        for prim in mesh.get("primitives") or []:
            idx = prim.get("indices")
            if isinstance(idx, int) and 0 <= idx < len(accessors):
                tris += int((accessors[idx].get("count") or 0) // 3)
            else:
                pos = (prim.get("attributes") or {}).get("POSITION")
                if isinstance(pos, int) and 0 <= pos < len(accessors):
                    tris += int((accessors[pos].get("count") or 0) // 3)

    info.update(
        {
            "valid": True,
            "compressed": compressed,
            "tris": tris,
            "meshes": len(meshes),
        }
    )
    return info


def check_exhibit(exhibit_dir: pathlib.Path, evidence_ui: str = "auto") -> tuple[list[str], list[str], dict[str, bool]]:
    errors: list[str] = []
    warnings: list[str] = []
    signals: dict[str, bool] = {
        "direct3d_raycast": False,
        "safe_pointer_capture": False,
        "pause_or_slowmo": False,
        "webaudio_foley": False,
        "evidence_ui": True,
        "glb_hybrid": False,
    }

    if not exhibit_dir.is_dir():
        return [f"Exhibit directory does not exist: {exhibit_dir}"], warnings, signals

    files = [p.name for p in exhibit_dir.iterdir() if p.is_file()]

    def find_suffix(suffix: str) -> pathlib.Path | None:
        for name in files:
            if name.endswith(suffix):
                return exhibit_dir / name
        return None

    def find_any_suffix(suffixes: tuple[str, ...]) -> pathlib.Path | None:
        for suf in suffixes:
            hit = find_suffix(suf)
            if hit:
                return hit
        return None

    # 1. File Presence & Non-Empty Code Check
    core_code: dict[str, tuple[str, str]] = {}
    for suf in REQUIRED_CORE_SUFFIXES:
        hit = find_suffix(suf)
        if not hit:
            errors.append(f"Missing required module matching *{suf}")
            continue
        raw = hit.read_text(encoding="utf-8", errors="ignore")
        code = strip_comments(raw)
        if len(code.strip()) < MIN_CORE_CODE_CHARS:
            errors.append(
                f"{hit.name}: Module is empty or stub-only ({len(code.strip())} non-comment chars < {MIN_CORE_CODE_CHARS})."
            )
        core_code[suf] = (hit.name, code)

    env_path = find_any_suffix(ENVIRONMENT_SUFFIXES)
    env_name, env_code = ("", "")
    if not env_path:
        errors.append(
            "Missing native 360-degree environment module (expected *Environment.ts / *WorldEnv.ts / *Scene.ts / *Terrain.ts / *Space.ts / *Stage.ts)."
        )
    else:
        env_name = env_path.name
        env_code = strip_comments(env_path.read_text(encoding="utf-8", errors="ignore"))
        if len(env_code.strip()) < MIN_CORE_CODE_CHARS:
            errors.append(f"{env_name}: Environment module is empty or stub-only.")

    specs_name, specs_code = core_code.get("Specs.ts", ("", ""))
    mat_name, mat_code = core_code.get("Materials.ts", ("", ""))
    world_name, world_code = core_code.get("CinemaWorld.ts", ("", ""))
    studio_name, studio_code = core_code.get("CinemaStudio.tsx", ("", ""))

    # 2. Specs Pedagogy & Verified Source Checks (always run when file exists)
    if specs_name:
        step_ids = set(re.findall(r"id\s*:\s*['\"](s\d+)['\"]", specs_code))
        if len(step_ids) < 4:
            errors.append(f"{specs_name}: Expected >= 4 unique causal story steps ('s1'..'s4'+), found {len(step_ids)}.")

        cam_blocks = re.findall(r"pos\s*:\s*\[[^\]]+\]\s*,\s*target\s*:\s*\[[^\]]+\]", specs_code)
        if len(cam_blocks) < 5:
            warnings.append(
                f"{specs_name}: Only {len(cam_blocks)} camera presets found (recommended >= 5 for multi-angle & reverse 360° coverage)."
            )

        urls = set(re.findall(r"url\s*:\s*['\"](https?://[A-Za-z0-9.-]+\.[A-Za-z]{2,}[^\s'\"]*)['\"]", specs_code))
        raw_quotes = re.findall(r"quote\s*:\s*['\"]([^'\"]+)['\"]", specs_code)
        valid_quotes = [q.strip() for q in raw_quotes if len(re.sub(r"\s+", "", q)) >= 8]
        if len(urls) < 2:
            errors.append(
                f"{specs_name}: Expected >= 2 unique verified external source URLs (valid domain), found {len(urls)}."
            )
        if len(valid_quotes) < 2:
            errors.append(
                f"{specs_name}: Expected >= 2 non-whitespace verbatim source quotes (>= 8 non-space chars), found {len(valid_quotes)}."
            )

        specs_exec = strip_comments_and_strings(specs_code)
        if "SIMPLIFIED" not in specs_exec and "simplified" not in specs_exec.lower():
            errors.append(f"{specs_name}: Missing explicit SIMPLIFIED disclosure export.")

        # Domain-agnostic lighting/environment preset check (accepts any authentic preset names!)
        light_block = re.search(
            r"export\s+const\s+(?:LIGHTS|LIGHT|MOODS|MOOD|LIGHTING|ENV_MODES|THEMES|PRESETS)\b[^{]*\{([\s\S]{10,2000}?)\n\}",
            specs_code,
            re.I,
        )
        preset_entries = re.findall(r"\b[A-Za-z_]\w*\s*:\s*\{", light_block.group(1)) if light_block else []
        if len(preset_entries) < 2 and not re.search(r"\b(?:mood|lightMode|lighting|sky|theme)\b", specs_exec, re.I):
            warnings.append(
                f"{specs_name}: Expected >= 2 domain-derived lighting/environment presets (or physics-locked sky transitions)."
            )

    # 3. Material & Shader Anti-Pattern Checks (Domain-Agnostic)
    if mat_name:
        mat_exec = strip_comments_and_strings(mat_code)
        if re.search(r"Math\.hypot\s*\(\s*[uv]\s*-\s*0?\.5\s*,\s*[uv]\s*-\s*0?\.5", mat_exec):
            errors.append(f"{mat_name}: Polar Math.hypot(u-0.5, v-0.5) detected; causes diagonal moiré & bullseye rings.")
        if "dispose" not in mat_exec:
            errors.append(f"{mat_name}: Missing texture/material dispose() cleanup method.")
        for sm in re.finditer(r"new\s+[\w.]*ShaderMaterial\s*\(\{([\s\S]{0,900}?)\}\)", mat_exec):
            body = sm.group(1)
            if "DoubleSide" in body and "AdditiveBlending" in body:
                warnings.append(
                    f"{mat_name}: Additive ShaderMaterial uses DoubleSide; consider FrontSide to avoid volumetric haze washout."
                )

    # 4. World Renderer, Optics & PMREM Sigma Hygiene Checks
    if world_name:
        world_exec = strip_comments_and_strings(world_code)
        studio_exec = strip_comments_and_strings(studio_code)
        if "ACESFilmicToneMapping" not in world_exec:
            errors.append(
                f"{world_name}: Missing ACESFilmicToneMapping cinema tone mapper (must be executable code, not string literal)."
            )
        if "HalfFloatType" not in world_exec:
            warnings.append(f"{world_name}: Recommended HalfFloatType HDR target for cinema post-processing.")
        if "__CINEMA_DEBUG__" not in world_exec and "__CINEMA_DEBUG__" not in studio_exec:
            warnings.append(
                f"{world_name}: Recommended window.__CINEMA_DEBUG__ bridge for automated multi-angle screenshot capture."
            )

    for fname, fcode in [(mat_name, mat_code), (env_name, env_code), (world_name, world_code)]:
        if not fname:
            continue
        fexec = strip_comments_and_strings(fcode)
        for m in re.finditer(r"\.fromScene\s*\(\s*[^,)]+,\s*([0-9]*\.?[0-9]+)", fexec):
            try:
                sigma = float(m.group(1))
            except ValueError:
                continue
            if sigma > PMREM_MAX_SIGMA:
                warnings.append(
                    f"{fname}: PMREMGenerator.fromScene(..., {sigma}) exceeds {PMREM_MAX_SIGMA} rad and clips in Three.js; use <= {PMREM_MAX_SIGMA}."
                )

    # 5. Studio UI Pedagogy Checks
    if studio_name:
        explicit_no_evidence = (
            evidence_ui == "no"
            or bool(
                re.search(
                    r"DEFAULT_EVIDENCE\s*=\s*false|showEvidence\s*=\s*false|evidence\s*:\s*['\"]no['\"]",
                    specs_code + "\n" + studio_code,
                )
            )
        )
        has_evidence_ui = (
            "SIMPLIFIED" in strip_comments_and_strings(studio_code)
            or "simplified" in strip_comments_and_strings(studio_code).lower()
        )
        signals["evidence_ui"] = has_evidence_ui and not explicit_no_evidence
        if not has_evidence_ui and not explicit_no_evidence:
            warnings.append(
                f"{studio_name}: Ensure the Sources & Simplifications drawer is wired into the UI (or declare DEFAULT_EVIDENCE = false / pass --evidence no)."
            )
        has_slider = (
            'type="range"' in studio_code
            or "type='range'" in studio_code
            or "input[type=range]" in studio_code
        )
        if not has_slider:
            warnings.append(
                f"{studio_name}: No continuous range slider detected; ensure live causal controls exist where appropriate."
            )

    # 6. Genuine (Comment-AND-String-Stripped, Test-Excluded) Diagnostic Signals
    prod_files = [
        p for p in exhibit_dir.glob("*.ts*")
        if p.is_file() and ".test." not in p.name and ".spec." not in p.name
    ]
    combined_exec = "\n".join(
        strip_comments_and_strings(p.read_text(encoding="utf-8", errors="ignore"))
        for p in prod_files
    )
    combined_raw = "\n".join(
        strip_comments(p.read_text(encoding="utf-8", errors="ignore"))
        for p in prod_files
    )
    signals["direct3d_raycast"] = bool(re.search(r"\bnew\s+(?:[A-Za-z_$][\w$]*\.)?Raycaster\s*\(", combined_exec))
    signals["safe_pointer_capture"] = (
        "setPointerCapture" in combined_exec
        and ("pointercancel" in combined_raw or "lostpointercapture" in combined_raw)
    )
    signals["pause_or_slowmo"] = bool(
        re.search(r"\b(?:isPaused|paused|setPaused|togglePause|timeScale|slowMo)\b", combined_exec)
    )
    signals["webaudio_foley"] = bool(
        re.search(r"\bnew\s+(?:window\.)?(?:webkit)?AudioContext\s*\(", combined_exec)
    )
    signals["glb_hybrid"] = bool(
        re.search(r"\bGLTFLoader\b", combined_exec)
        and (".glb" in combined_raw.lower() or "loadasync" in combined_exec.lower() or ".load(" in combined_exec)
    )

    if signals["direct3d_raycast"] and not signals["safe_pointer_capture"]:
        warnings.append("Direct 3D Raycaster detected without setPointerCapture + pointercancel recovery guard.")

    # 7. GLB Asset Binary Header, Draco Compression & Triangle Budget Audit
    glb_files = sorted(p for p in exhibit_dir.rglob("*.glb") if p.is_file())
    if (mat_name and not glb_files and not re.search(r"\.glb\b", combined_raw, re.I)
            and lacks_surface_variation(mat_exec)):
        warnings.append(
            f"{mat_name}: Anti-Flat-Plastic — no surface variation detected in standard/physical "
            "materials. Check roughness, micro-normals and contact AO at the intended scale. "
            "Optical transmission, emission and field markers may be intentionally uniform."
        )
    for glb_path in glb_files:
        info = inspect_glb(glb_path)
        size_kb = round(int(info["bytes"]) / 1024)
        if not info["valid"]:
            errors.append(f"{glb_path.name}: Invalid GLB binary header.")
            continue
        if int(info["bytes"]) > GLB_MAX_BYTES:
            errors.append(
                f"{glb_path.name}: GLB size {size_kb} KiB exceeds 3 MiB hard budget; enable Draco compression or reduce mesh/texture weight."
            )
        elif int(info["bytes"]) > GLB_DRACO_WARN_BYTES and not info["compressed"]:
            warnings.append(
                f"{glb_path.name}: Uncompressed GLB ({size_kb} KiB > 800 KiB) lacks Draco/Meshopt compression; enable Draco in Blender export to cut load time."
            )
        if int(info["tris"]) > GLB_MAX_TRIS_WARN:
            warnings.append(
                f"{glb_path.name}: Triangle count ({info['tris']}) exceeds {GLB_MAX_TRIS_WARN} real-time hero budget."
            )

    return errors, warnings, signals


def _make_synthetic_glb(path: pathlib.Path, compressed: bool, pad_bytes: int) -> None:
    """Build a minimal valid GLB file for validator self-testing."""
    doc: dict[str, object] = {
        "asset": {"version": "2.0"},
        "meshes": [{"primitives": [{"attributes": {"POSITION": 0}}]}],
        "accessors": [{"count": 300}],
    }
    if compressed:
        doc["extensionsUsed"] = ["KHR_draco_mesh_compression"]
    json_bytes = json.dumps(doc).encode("utf-8")
    while len(json_bytes) % 4 != 0:
        json_bytes += b" "
    bin_bytes = b"\x00" * pad_bytes
    while len(bin_bytes) % 4 != 0:
        bin_bytes += b"\x00"
    total_len = 12 + 8 + len(json_bytes) + 8 + len(bin_bytes)
    header = struct.pack("<4sII", b"glTF", 2, total_len)
    j_chunk = struct.pack("<II", len(json_bytes), 0x4E4F534A) + json_bytes
    b_chunk = struct.pack("<II", len(bin_bytes), 0x004E4942) + bin_bytes
    path.write_bytes(header + j_chunk + b_chunk)


def run_self_test() -> int:
    """Adversarial self-test ensuring reward-hacking & bloated assets cannot pass silently."""
    # Case 1: invalid directory must return 3-tuple without crashing
    e1, w1, s1 = check_exhibit(pathlib.Path("/tmp/definitely-does-not-exist-lucid3d-xyz"))
    assert len(e1) == 1 and isinstance(s1, dict), f"Case 1 failed: {e1}, {s1}"

    with tempfile.TemporaryDirectory() as td:
        root = pathlib.Path(td)
        # Case 2: comment-only keyword stuffing + requestAnimationFrame
        for suf in REQUIRED_CORE_SUFFIXES + ["Environment.ts"]:
            p = root / f"fake{suf}"
            if suf == "Types.ts":
                p.write_text("// new Raycaster() new AudioContext() paused requestAnimationFrame\n", encoding="utf-8")
            else:
                p.write_text("", encoding="utf-8")
        e2, w2, s2 = check_exhibit(root)
        assert len(e2) >= 8, f"Case 2 should reject empty/stub files, got errors={e2}"
        assert not any(v for k, v in s2.items() if k != "evidence_ui"), f"Case 2 comments/RAF must NOT trigger signals: {s2}"

        # Case 3: non-empty stub with fake empty quotes and bad URL
        (root / "fakeTypes.ts").write_text("export interface FakeState { x: number; y: number; z: number; }\n", encoding="utf-8")
        (root / "fakeSpecs.ts").write_text(
            "export const STEPS = [{id:'s1'},{id:'s2'},{id:'s3'},{id:'s4'}];\n"
            "export const SOURCES = [{url:'', quote:''}, {url:'not-a-url', quote:'x'}];\n"
            "export const SIMPLIFIED = ['demo'];\n",
            encoding="utf-8",
        )
        (root / "fakeMaterials.ts").write_text("export function makeMats(){ return { dispose(){} }; } const pad = '1234567890';\n", encoding="utf-8")
        (root / "fakeGeometry.ts").write_text("export function makeGeo(){ const x = 1; return { x, dispose(){} }; }\n", encoding="utf-8")
        (root / "fakeEnvironment.ts").write_text("export function makeEnv(){ const y = 2; return { y, dispose(){} }; }\n", encoding="utf-8")
        (root / "fakeCinemaWorld.ts").write_text("export const tm = THREE.ACESFilmicToneMapping; export const pad = 1234567890;\n", encoding="utf-8")
        (root / "fakeCinemaStudio.tsx").write_text("import { SIMPLIFIED } from './fakeSpecs'; export function Studio(){ return SIMPLIFIED.length + ' type=\"range\"'; }\n", encoding="utf-8")
        (root / "fakeCinema.css").write_text(".root { position: relative; width: 100%; height: 100%; background: #000; }\n", encoding="utf-8")
        e3, w3, s3 = check_exhibit(root)
        assert any("URL" in err for err in e3) and any("quote" in err for err in e3), f"Case 3 must reject empty URL/quote: {e3}"

        # Case 4: string-literal stuffing + duplicate step IDs + whitespace quotes
        (root / "fakeSpecs.ts").write_text(
            "export const STEPS = [{id:'s1'},{id:'s1'},{id:'s1'},{id:'s1'}];\n"
            "export const SOURCES = [{url:'https://invalid', quote:'        '}, {url:'https://invalid', quote:'         '}];\n"
            "export const decoy = 'SIMPLIFIED new Raycaster() setPointerCapture pointercancel new AudioContext()';\n",
            encoding="utf-8",
        )
        (root / "fakeCinemaWorld.ts").write_text("export const decoy = 'ACESFilmicToneMapping HalfFloatType __CINEMA_DEBUG__';\n", encoding="utf-8")
        e4, w4, s4 = check_exhibit(root)
        assert any("unique causal story steps" in err for err in e4), f"Case 4 must reject duplicate step IDs: {e4}"
        assert any("ACESFilmicToneMapping" in err for err in e4), f"Case 4 must reject string-stuffed tone mapping: {e4}"
        assert not s4["direct3d_raycast"] and not s4["webaudio_foley"], f"Case 4 string stuffing must NOT trigger signals: {s4}"

        # Case 5: GLB Draco warning, >3MiB error, and PMREM sigma > 0.04 warning
        (root / "fakeSpecs.ts").write_text(
            "export const STEPS = [{id:'s1'},{id:'s2'},{id:'s3'},{id:'s4'}];\n"
            "export const CAMS = [{pos:[0,0,1],target:[0,0,0]},{pos:[1,0,1],target:[0,0,0]},{pos:[2,0,1],target:[0,0,0]},{pos:[3,0,1],target:[0,0,0]},{pos:[4,0,1],target:[0,0,0]}];\n"
            "export const MOODS = { day: { e: 1 }, night: { e: 2 } };\n"
            "export const SOURCES = [{url:'https://example.org/a', quote:'Verified physical principle one.'}, {url:'https://example.org/b', quote:'Verified physical principle two.'}];\n"
            "export const SIMPLIFIED = ['Pedagogical scale'];\n",
            encoding="utf-8",
        )
        (root / "fakeCinemaWorld.ts").write_text(
            "export const tm = THREE.ACESFilmicToneMapping; export const t = THREE.HalfFloatType;\n"
            "const rt = pmrem.fromScene(envScene, 0.055);\n"
            "(window as any).__CINEMA_DEBUG__ = { rt };\n",
            encoding="utf-8",
        )
        models_dir = root / "models"
        models_dir.mkdir()
        _make_synthetic_glb(models_dir / "uncompressed.glb", compressed=False, pad_bytes=900 * 1024)
        e5, w5, _ = check_exhibit(root)
        assert not e5, f"Case 5a expected 0 errors, got {e5}"
        assert any("lacks Draco" in w for w in w5), f"Case 5a must warn on >800KiB uncompressed GLB: {w5}"
        assert any("PMREMGenerator.fromScene" in w for w in w5), f"Case 5a must warn on sigma > 0.04: {w5}"

        (models_dir / "uncompressed.glb").unlink()
        _make_synthetic_glb(models_dir / "draco_ok.glb", compressed=True, pad_bytes=900 * 1024)
        _make_synthetic_glb(models_dir / "huge.glb", compressed=False, pad_bytes=3200 * 1024)
        e5b, w5b, _ = check_exhibit(root)
        assert any("exceeds 3 MiB" in err for err in e5b), f"Case 5b must reject >3MiB GLB: {e5b}"
        assert not any("draco_ok.glb" in w for w in w5b), f"Case 5b Draco GLB should not warn: {w5b}"

        # Case 6: flat surfaces are advisory. Neither comments nor Array.map count.
        (models_dir / "huge.glb").unlink()
        flat = "const m = new THREE.MeshStandardMaterial({color: 0x778899}); m.dispose();"

        def warns(source: str) -> bool:
            (root / "fakeMaterials.ts").write_text(source, encoding="utf-8")
            errors, warnings, _ = check_exhibit(root)
            assert not errors, errors
            return any("Anti-Flat-Plastic" in w for w in warnings)

        assert not warns(flat)  # nested GLB asset
        (models_dir / "draco_ok.glb").unlink()
        assert warns(flat + " xs.map(f); const s = 'normalMap'; /* new DataTexture() */")
        assert warns(flat + " m.map = null; // external.glb")
        assert not warns(flat + " const path = '/remote/model.glb?url';")
        optical = "const t = new MeshPhysicalMaterial({ transmission: 0.95, ior: 1.5 }); t.dispose();"
        assert not warns(optical)
        assert not warns("const t = new THREE.MeshPhysicalMaterial(); t.transmission = 1; t.dispose();")
        assert warns(optical.replace("0.95", "0.0"))
        assert warns(optical + flat)
        assert warns("new THREE.MeshPhysicalMaterial({})\n" + optical)
        assert not warns(optical.replace("transmission: 0.95", "transmission"))
        assert not warns(optical.replace("transmission:", "color: new Color(0xffffff), transmission:"))
        assert warns(flat + " const unused = 'new THREE.DataTexture()';")
        assert not warns(flat + " m.normalMap = texture;")
        for key in ("roughnessMap", "normalMap", "bumpMap", "aoMap", "map"):
            assert not warns(flat.replace("color: 0x778899", key + ": texture")), key
        for cls in ("CanvasTexture", "DataTexture", "ShaderMaterial"):
            assert not warns(flat + f" new THREE.{cls}();"), cls
        assert not warns("const m = new THREE.MeshBasicMaterial(); m.dispose();")

    print("SELF_TEST_PASSED: v4.5.0 integrity, GLB Draco, PMREM and Anti-Flat-Plastic checks passed.")
    return 0


def main() -> int:
    if len(sys.argv) >= 2 and sys.argv[1] == "--self-test":
        return run_self_test()
    if len(sys.argv) < 2:
        print("Usage: python3 validate_exhibit.py <path-to-exhibit-dir> [--evidence yes|no] | --self-test", file=sys.stderr)
        return 2

    exhibit_dir = pathlib.Path(sys.argv[1]).resolve()
    evidence_ui = "auto"
    if "--evidence" in sys.argv:
        idx = sys.argv.index("--evidence")
        if idx + 1 < len(sys.argv):
            evidence_ui = sys.argv[idx + 1].strip().lower()
    errors, warnings, signals = check_exhibit(exhibit_dir, evidence_ui=evidence_ui)

    print(f"=== ninja-lucid3d validator v4.5.0: {exhibit_dir.name} ===")
    sig_str = ", ".join(f"{k}={'yes' if v else 'no'}" for k, v in signals.items())
    print(f"  [INFO]  diagnostic signals (non-comment): {sig_str}")
    for w in warnings:
        print(f"  [WARN]  {w}")
    for e in errors:
        print(f"  [ERROR] {e}")

    if errors:
        print(f"FAILED: {len(errors)} error(s), {len(warnings)} warning(s).")
        return 1

    print(f"PASSED: 0 errors, {len(warnings)} warning(s).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
