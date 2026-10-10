cmake_minimum_required(VERSION 3.16)
project(DredmorReconstructed CXX C)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

include_directories(
    ${CMAKE_CURRENT_SOURCE_DIR}/src/include
    ${CMAKE_CURRENT_SOURCE_DIR}/src/include/dredmor
)

# Optional SDL and dependencies lookup
find_package(SDL)
find_package(OpenGL)
find_package(OpenAL)

add_definitions(-DENABLE_REVERSE_ENGINEERING)

# Add headers target for IDEs and static verification
file(GLOB_RECURSE RE_HEADERS "src/include/dredmor/*.hpp")

add_custom_target(headers_check
    SOURCES ${RE_HEADERS}
)

# Example executable target for tests and reimplementation
# add_executable(dredmor_re src/main.cpp)
