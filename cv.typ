#set document(title: "Amirali - CV", author: "Amirali")
#set page(paper: "a4", margin: (x: 1.8cm, y: 1.5cm))
#set text(size: 11pt)
#set par(leading: 0.6em)
#show heading.where(level: 2): it => block(above: 1.1em, below: 0.7em)[#text(size: 12pt)[#upper(it.body)] #v(-0.55em) #line(length: 100%, stroke: 0.6pt)]
#show link: underline

#align(center)[
  #text(size: 22pt, weight: "bold")[Amirali] \
  Backend and Linux developer · Qom, Iran \
  #link("mailto:a.a.drv73358@gmail.com")[a.a.drv73358\@gmail.com] · #link("https://github.com/aamiroo")[github.com/aamiroo] · #link("https://aamiroo.github.io/AboutMe/")[aamiroo.github.io/AboutMe]
]

== Education
*B.Sc. Computer Engineering*, Islamic Azad University, Qom Branch #h(1fr) 3rd semester, present

== Projects
*GameStat*: Linux gaming performance overlay #h(1fr) #link("https://github.com/aamiroo/gamestat")[GitHub] \
_C++17, Python, Vulkan, OpenGL/EGL, CMake, NVML, pytest, GitHub Actions_
- Built an overlay showing FPS, frame time, 1% and 0.1% lows, CPU, RAM and NVIDIA GPU telemetry.
- Wrote a Vulkan layer and GLX/EGL interceptors that send frame events over Unix datagram sockets without blocking the game.
- Added automated tests, CI and a re-runnable install script.

*SourcesList*: Debian APT source generator #h(1fr) #link("https://github.com/aamiroo/SourcesList")[GitHub] \
_FastAPI, SQLAlchemy, Alembic, PostgreSQL, Docker Compose, JavaScript_
- Generates validated legacy and Deb822 configurations from release metadata kept in JSON.
- Added shareable pastes with a two-hour lifetime, database migrations and tests.

*Eitaa Anonymous Messaging*: mini app backend and UI (in development) \
_FastAPI, SQLAlchemy, SQLite, JWT, JavaScript_
- Built the messaging API, admin console and user blocking; validates Eitaa sign-in data with HMAC-SHA256.

*Telegram Reminder Bot* #h(1fr) #link("https://github.com/aamiroo/Telgram_bot")[GitHub] \
_Python, python-telegram-bot, MySQL, pytest_
- Sends registered users a daily reminder and restores scheduled jobs after restart.

== Skills
*Languages:* Python, C++, JavaScript, SQL, Bash; learning Go \
*Backend and data:* FastAPI, Pydantic, SQLAlchemy, Alembic, PostgreSQL, SQLite, MySQL \
*Systems and tools:* Linux, Unix sockets, Docker, systemd, Git, GitHub Actions, CMake, uv, pytest

== Currently learning
Networking and network programming, Linux server administration, API security, Go.
