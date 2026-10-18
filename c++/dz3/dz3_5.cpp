#include <iostream>
main() {
    const int n = 6;
    int massive[n]{};
    std::cout<<"pull integers in massive: " << "\n";
    int i = 0;
    while (i < n) {
        std::cin>>massive[i];
        i++;
    }
    std::cout<<"chetnie chisla massiva: " << "\n";
    for (i=0; i < n; i++) {
        int a = massive[i];
        if ((a % 2) == 0) {
            std::cout<< a << "\n";
        }
    }
    std::cout<<std::endl;
}