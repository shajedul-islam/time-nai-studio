// Session 003 — in C, a char is just a small number (its ASCII code).
// Compile: gcc ascii.c -o ascii && ./ascii
#include <stdio.h>

// Print the 8 bits of one byte, e.g. 65 -> 01000001
void print_bits(unsigned char c)
{
    for (int i = 7; i >= 0; i--)
    {
        printf("%d", (c >> i) & 1);
    }
}

int main(void)
{
    // 1. A letter is a number
    printf("'A' = %d, 'B' = %d, 'a' = %d\n", 'A', 'B', 'a');

    // 2. ...and the number can be printed as a letter
    printf("72 73 as characters: %c%c\n", 72, 73);

    // 3. Each character fits in one byte
    char word[] = "HI";
    for (int i = 0; word[i] != '\0'; i++)
    {
        printf("%c = %3d = ", word[i], word[i]);
        print_bits(word[i]);
        printf("\n");
    }

    // 4. Lowercase is uppercase + 32
    char small = 'A' + 32;
    printf("'A' + 32 = '%c'\n", small);

    // 5. The digit character '7' is not the number 7
    printf("'7' = %d, but '7' - '0' = %d\n", '7', '7' - '0');

    return 0;
}
