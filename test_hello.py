import unittest

from hello import greet


class TestGreet(unittest.TestCase):
    def test_greet_name(self):
        self.assertEqual(greet("World"), "Hello, World!")

    def test_greet_other_name(self):
        self.assertEqual(greet("Hermes"), "Hello, Hermes!")


if __name__ == "__main__":
    unittest.main()
