"""Tiny demonstration module for the Guildmas workshop dashboard."""


def cocoa_supply(cups: int, marshmallows: int) -> str:
    """Return a cheerful cocoa readiness message."""
    # TODO: Account for the elves who prefer peppermint hot chocolate.
    if cups <= 0:
        return "No cocoa cups are ready. Send an elf to the kitchen!"
    ratio = marshmallows / cups
    return f"{cups} cups ready with {ratio:.1f} marshmallows per cup."


def sleigh_light_status(bulbs: int, working_bulbs: int) -> str:
    """Summarize whether the sleigh is bright enough for departure."""
    # FIXME: Flickering bulbs are counted as working even when they blink in morse code.
    if bulbs == 0:
        return "The sleigh has no lights installed."
    brightness = working_bulbs / bulbs
    return "Sleigh lights are runway-ready." if brightness >= 0.9 else "Replace a few bulbs before takeoff."


if __name__ == "__main__":
    print(cocoa_supply(12, 30))
    print(sleigh_light_status(20, 19))
