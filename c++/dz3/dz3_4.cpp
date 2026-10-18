#include<iostream>
main() {
    int number[5]{};

    std::cout<<"enter all numbers in massive" <<std::endl;
    std::cin>>number[0];
    std::cin>>number[1];
    std::cin>>number[2];
    std::cin>>number[3];
    std::cout<<::std::endl;
    std::cout<<"first number in massive is: " << number[0] << std::endl;
    std::cout<<"last number in massive is : " << number[3]<< std::endl;
    std::cout<<"multiplication of these numbers is: " << number[0] * number[3] <<std::endl;
}