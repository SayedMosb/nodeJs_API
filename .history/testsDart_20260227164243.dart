import 'dart:io';
void main(){
int minute =stdin.readByteSync();
int hourse = minute ~/minute;
int reminder = minute %60;
int minutes =reminder ~/60;
int secounds =reminder %60;

print("hours: ${hourse}");
print("minutes: ${minutes}");
print("secounds: ${secounds}");

}