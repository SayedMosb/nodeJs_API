import 'dart:io';
void main(){
  print("enter the number of secound: ");
int minute =stdin.readLineSync();
minute = int.parse(minute);
int hourse = minute ~/3600;
int reminder = minute %3600;
int minutes =reminder ~/60;
int secounds =reminder %60;

print("hours: ${hourse}");
print("minutes: ${minutes}");
print("secounds: ${secounds}");

}