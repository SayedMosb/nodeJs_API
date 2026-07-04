#include <stdio.h>
#define size 5
void modifyArray(int b[],size_t size);
void modifyElement(int e);
int main(void) 
{

    int a[size]={0,1,2,3,4};
    puts("effects of passing entire array by refernce:\n\nThe value of the original array are: ");
    for (size_t i=0 ;i<size;i++){
        printf("%3d".a[i]);
    }
    puts(" ");
    modifyArray(a,size);
     puts("the value of modified array are: ");
    
for (size_t i=0 ;i<size;i++){
        printf("%3d".a[i]);
    }
    printf("\n\nEffects of passing array element by value:\n\nthe value of a[3] is\n",a[3]);
    modifyElement(a[3]);

    printf("the value of a[3] is %d\n",a[3]);

    return 0;
}

void modifyArray(int b[],size_t size){
    for(size_t j=0;j<size;i++){
        b[i] *=2;
    }
}

void modifyElement(int e){
    printf("value in modifyElement is %d\n", e *=2);
}
