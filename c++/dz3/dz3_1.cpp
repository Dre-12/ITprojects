#include<iostream>
main() {
    int x;
    std::cout<<"enter a integer from 11 to 999999"<<std::endl;
    std::cin>>x;
    if (10 < x && x < 1000000) {
        int sum = 0;
        int original_x = x;
        while (x>0) {
            sum += x%10;
            x = x / 10;
        }
        std::cout << "sum of digits in "<< original_x << " is: " << sum <<std::endl;
    }
    else {
        std::cout << "incorrect number" <<std::endl;
    }
}