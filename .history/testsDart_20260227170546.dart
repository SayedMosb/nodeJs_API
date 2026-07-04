import 'dart:io';
void main(){
  print("enter the number of secound: ");
int Grade =int.parse(stdin.readLineSync()!);

if(Grade >= 90){
  print("A+");
}else if(Grade >= 85){
  print("A");
}else if (Grade >= 75){
  print("B");
}else if(Grade >= 60){
  print("C");
}else{
  print("D");
}


}