Candidate: MSYS2 UCRT64 GCC
Status: INSTALLED FOR M0-03
Role under investigation: C compiler for a later compile of the pinned Xpple Cubiomes revision
Source URL: https://github.com/msys2/msys2-installer/releases/tag/2026-11-20
Retrieved revision: installer `msys2-x86_64-20261120.exe`, SHA-256 `8b715fa9e2a667f5c21b34a02d75185eead325370b9a7e5851cf56ae09160370`; package `mingw-w64-ucrt-x86_64-gcc` 16.2.0-7
SPDX: Installer BSD-3-Clause. GCC `GPL-3.0-or-later WITH GCC-exception-3.1 AND GFDL-1.3-or-later`. CMake MIT. Ninja Apache-2.0.
Redistribution: The installer license permits redistribution with its notice. The GCC runtime exception covers linking `libgcc`. This record does not approve redistribution of the compiler or of Cubiomes.
Versions claimed by upstream: GCC 16.2.0, target `x86_64-w64-mingw32`, installed from the UCRT64 repository. The built test links `api-ms-win-crt-*.dll`, which is the Universal C runtime.
Build system: Native Windows compiler. CMake 4.5.1 and Ninja 1.13.2 were installed because the pinned Xpple README builds with CMake.
Browser or native target: Native. No WebAssembly toolchain was installed.
License or maintenance concern: This is a local tool. It is not a project dependency and it is not the production engine.
Decision: not selected
Evidence path: tests/evidence/M0-03/2026-12-02-ucrt64-gcc.md

The Xpple README at `c4d818d` says MSVC is not supported and names MinGW, UCRT64, Clang, or GCC. This installation is UCRT64 GCC, and CMake is the build command that README shows. The library itself was not cloned or compiled.
