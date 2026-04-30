# Simple Python Calculator
def calculate():
    try:
        n1 = float(input("Enter first number: "))
        n2 = float(input("Enter second number: "))
        op = input("Enter operator (+, -, *, /): ")
        if op == '+': print(n1 + n2)
        elif op == '-': print(n1 - n2)
        elif op == '*': print(n1 * n2)
        elif op == '/': print(n1 / n2 if n2 != 0 else "Error: Div by 0")
        else: print("Invalid operator")
    except ValueError:
        print("Invalid input")
calculate()
