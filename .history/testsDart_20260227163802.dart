import 'dart:io';

int minute =stdin.readByteSync();
int hourse = minute ~/minute;
int reminder = minute %60;
int minutes =reminder ~/60;
int secounds =reminder %60;

Stdoutprint("hour",hour);