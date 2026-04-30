#include <stdio.h>

int main() {
    int a[10],s_e=0,s_o=0;
    for(int i=0;i<10;i++)
    // Write C code here
{ printf("enter the ele at index %d",i);
    scanf("%d",&a[i]);
    if(i%2==1)
    s_o+=a[i];
    else
    s_e+=a[i];
    
}

printf("sum of even index is %d, sum of odd index is %d ",s_e,s_o);
}
