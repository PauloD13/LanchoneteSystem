# Avisos de terceiros

O Foods and Goods é distribuído sob a Apache License 2.0 (ver `LICENSE` e
`NOTICE`) e usa componentes de terceiros, cada um com a sua própria licença.
Este arquivo lista o que o sistema leva em produção e reproduz os avisos que
essas licenças exigem.

Todas as licenças abaixo são permissivas (permitem uso comercial,
modificação e redistribuição, desde que os avisos sejam mantidos). Nenhuma
das dependências Apache-2.0 traz um arquivo `NOTICE` próprio.

## Como esta lista foi gerada

A partir da árvore de dependências de produção de cada pasta
(`npm ls --omit=dev --all`) e do campo `license` do `package.json` de cada
pacote instalado. O levantamento é conservador: pode incluir pacotes de
ferramenta que não vão para a imagem final. Refaça-o ao atualizar
dependências (o Dependabot abre esses PRs).

## Backend (API)

**MIT** (103): @standard-schema/spec@1.1.0, accepts@2.0.0, body-parser@2.4.0, bytes@3.1.2, c12@3.1.0, call-bind-apply-helpers@1.0.2, call-bound@1.0.4, chokidar@4.0.3, citty@0.1.6, citty@0.1.6, confbox@0.2.4, confbox@0.2.4, consola@3.4.2, content-disposition@2.0.1, content-type@2.1.0, cookie-signature@1.2.2, cookie@0.7.2, cors@2.8.6, debug@4.4.3, defu@6.1.7, depd@2.0.0, destr@2.0.5, dunder-proto@1.0.1, ee-first@1.1.1, effect@3.22.5, empathic@2.0.0, encodeurl@2.0.0, es-define-property@1.0.1, es-errors@1.3.0, es-object-atoms@1.1.2, escape-html@1.0.3, etag@1.8.1, express-rate-limit@8.7.5, express@5.3.0, exsolve@1.1.1, fast-check@3.23.2, finalhandler@2.1.1, forwarded@0.2.0, fresh@2.0.0, function-bind@1.1.2, get-intrinsic@1.3.0, get-proto@1.0.1, giget@2.0.0, gopd@1.2.0, has-symbols@1.1.0, hasown@2.0.4, helmet@8.3.0, http-errors@2.0.1, iconv-lite@0.7.3, ip-address@10.7.6, ipaddr.js@1.9.1, is-promise@4.0.0, jiti@2.7.0, jsonwebtoken@9.0.3, jwa@2.0.1, jws@4.0.1, lodash.includes@4.3.0, lodash.isboolean@3.0.3, lodash.isinteger@4.0.4, lodash.isnumber@3.0.3, lodash.isplainobject@4.0.6, lodash.isstring@4.0.1, lodash.once@4.1.1, math-intrinsics@1.1.0, media-typer@1.1.1, merge-descriptors@2.0.0, mime-db@1.54.0, mime-types@3.0.2, ms@2.1.3, negotiator@1.1.0, node-fetch-native@1.6.7, nypm@0.6.10, object-assign@4.1.1, object-inspect@1.13.4, ohash@2.0.12, on-finished@2.4.1, parseurl@1.3.3, path-to-regexp@8.4.2, pathe@2.0.3, perfect-debounce@1.0.0, pkg-types@2.3.3, proxy-addr@2.0.8, pure-rand@6.1.0, range-parser@1.3.0, raw-body@3.0.2, rc9@2.1.2, readdirp@4.1.2, router@2.2.0, safe-buffer@5.2.1, safer-buffer@2.1.2, send@1.2.1, serve-static@2.2.1, side-channel-list@1.0.1, side-channel-map@1.0.1, side-channel-weakmap@1.0.2, side-channel@1.1.1, statuses@2.0.2, tinyexec@1.3.1, toidentifier@1.0.1, type-is@2.1.0, unpipe@1.0.0, vary@1.1.2, zod@4.6.7

**Apache-2.0** (10): @prisma/client@6.19.3, @prisma/config@6.19.3, @prisma/debug@6.19.3, @prisma/engines-version@7.1.1-3.c2990dca591cba766e3b7ef5d9e8a84796e47ab7, @prisma/engines@6.19.3, @prisma/fetch-engine@6.19.3, @prisma/get-platform@6.19.3, ecdsa-sig-formatter@1.0.11, prisma@6.19.3, typescript@6.0.3

**ISC** (5): inherits@2.0.4, once@1.4.0, semver@7.8.6, setprototypeof@1.2.0, wrappy@1.0.2

**BSD-3-Clause** (3): buffer-equal-constant-time@1.0.1, deepmerge-ts@8.0.2, qs@6.17.1

**BSD-2-Clause** (2): dotenv@18.0.10, dotenv@18.0.10

## Frontend (telas)

**MIT** (9): @remix-run/route-pattern@0.22.1, @types/react-dom@19.3.0, @types/react@19.3.2, cookie-es@3.1.1, csstype@3.2.4, react-dom@19.3.1, react-router@8.5.3, react@19.3.1, scheduler@0.28.0

**OFL-1.1** (2): @fontsource/fredoka@5.3.0, @fontsource/nunito@5.3.0

## Fontes

As telas empacotam, a partir de `@fontsource`, os arquivos das fontes
abaixo, ambas sob a SIL Open Font License 1.1 (reproduzida em seguida):

- **Fredoka** — Copyright 2016 The Fredoka Project Authors (https://github.com/hafontia/Fredoka-One)
- **Nunito** — Copyright 2014 The Nunito Project Authors (https://github.com/googlefonts/nunito) Nunito-Italic[wght].ttf: Copyright 2014 The Nunito Project Authors (https://github.com/googlefonts/nunito)

### SIL Open Font License, Version 1.1

```text
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
```
