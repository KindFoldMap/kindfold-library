def how_many_cups(damp, hot):
    """damp: 0 is dust, 100 is mud"""
    if damp >= 40: return 0
    return 2 if hot else 1
