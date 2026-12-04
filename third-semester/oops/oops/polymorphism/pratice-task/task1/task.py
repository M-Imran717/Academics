class Circle:
    def __init__(self,radius):
        self.__radius = radius
    @property
    def radius(self):
        return self.__radius
    @radius.setter
    def radius(self,r):
        self.__radius = r
    @radius.deleter
    def radius(self):
        self.__radius = None
    def cal_area(self):
        area = 3.14 * self.__radius * self.__radius
        return area
    def __str__(self):
         return f"Shape : Circle | Area : {self.cal_area()}"

class Rectangle:
    def __init__(self,width,length):
        self.__width = width
        self.__length = length
    
    @property
    def width(self):
        return self.__width
    @width.setter
    def width(self,w):
        self.__width = w
    @width.deleter
    def width(self):
        self.__width = None

    @property
    def length(self):
        return self.__length
    @length.setter
    def length(self,l):
        self.__length = l
    @length.deleter
    def length(self):
        self.__length = None

    def cal_area(self):
        area = self.__length * self.__width
        return area 
    def __str__(self):
        return f"Shape : Rectangle | Area : {self.cal_area()}"

class Triangle:
    def __init__(self,base,height):
        self.__base = base 
        self.__height = height
    def __str__(self):
        return f"shape : Triangle"

circle = Circle(3)
rectangle = Rectangle(5,10)
triangle = Triangle(2,3)

#function to call the method cal_area
def call_method_cal_area(shape):
     if hasattr(shape,"cal_area"):
         print(shape.cal_area())
     else:
         print("Unknown Shape : ")


call_method_cal_area(circle)
call_method_cal_area(rectangle)
call_method_cal_area(triangle)


class Money:
    def __init__(self,money):
        self.__money = money
    def __add__(self,other):
        return Money(self.__money + other.__money)

    def __str__(self):
        return f"Money : {self.__money}"


m1 = Money(20000)
m2 = Money(3000)
m3 = m1 + m2 
print(m3)