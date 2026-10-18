#include <iostream>
main() {
    int target;

    std::cout<<"enter natural number" << std::endl;
    std::cin>>target;

    int number = 100;

    std::cout<<"all 3-digits numbers with sum " << target << ": " << std::endl;

    do {
        int a = number / 100;
        int b = (number / 10)%10;
        int c = number %10;
        int current_sum = a + b + c;
        if (current_sum == target) {
            std::cout << number << std::endl;
        }
        number++;
    } while (number <= 999);
}