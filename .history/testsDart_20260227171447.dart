import 'dart:io';
void main(){
  print("enter the number 1 : ");
int num1 =int.parse(stdin.readLineSync()!);


  print("enter the operator : ");
String op =stdin.readLineSync()!;

  print("enter the number 2: ");
int num2=int.parse(stdin.readLineSync()!);

switch(op){

  case '+':
    print("sum of two: ${num1 + num2}");
    break;
     case '-':
    print("sum of two: ${num1 - num2}");
    break;
     case '*':
    print("sum of two: ${num1 * num2}");
    break;
     case '/':
    print("sum of two: ${num1 ~/ num2}");
    break;
    default:
    print("error operation");
    break;
    
}


}