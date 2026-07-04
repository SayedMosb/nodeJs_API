import 'dart:io';
void main(){
  print("enter the number of secound: ");
int secounds =int.parse(stdin.readLineSync()!);

int hourse = secounds ~/3600;
int reminder = secounds %3600;
int minutes =reminder ~/60;
int secound =reminder %60;

print("hours: ${hourse}");
print("minutes: ${minutes}");
print("secounds: ${secound}");

}