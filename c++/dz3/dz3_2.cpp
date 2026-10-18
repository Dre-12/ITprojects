#include<iostream>
main() {
    int height;
    std::cout<<"enter height of triangle"<<std::endl;
    std::cin>>height;

    for (int i = 1; i <= height; ++i) {
        for (int j = 1; j <= i; ++j) {
            std::cout<<"*";
        }
        std::cout << std::endl;
    }
}