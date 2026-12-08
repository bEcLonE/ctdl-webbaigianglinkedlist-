const examSections = {
  setup: String.raw`#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

class Date {
    int d, m, y;
    friend class KhoVanChuyen;
public:
    Date(int ngay, int thang, int nam){
        d = ngay;
        m = thang;
        y = nam;
    }
};

class KienHang {
    string sMaKien;
    string sTenKhach;
    int iKhoiLuong;
    Date dNgayGui;
    KienHang* pNext;
    friend class KhoVanChuyen;
public:
    KienHang(string ma, string ten, int kl, Date ngay) : dNgayGui(ngay)
    {
        sMaKien = ma;
        sTenKhach = ten;
        iKhoiLuong = kl;
        pNext = NULL;
    }
};

class KhoVanChuyen {
    KienHang* pHead;
    KienHang* pTail;
public:
    KhoVanChuyen(){
        pHead = pTail = NULL;
    }
    ~KhoVanChuyen() {
        while (pHead != NULL) {
            KienHang* pOld = pHead;
            pHead = pHead->pNext;
            delete pOld;
        }
        pTail = NULL;
    }
    KienHang* ThemKienHang(KienHang k);
    void LietKeQuaTai(int iNguongKhoiLuong);
    void XuatKien(int n);
};`,

  a: String.raw`KienHang* KhoVanChuyen::ThemKienHang(KienHang k){
    KienHang *pAdd = new KienHang(k);
    if (pHead == NULL || pAdd -> sMaKien < pHead -> sMaKien){
        pAdd -> pNext = pHead;
        pHead = pAdd;
    }
    else{
        KienHang *pWalker = pHead;
        while ((pWalker -> pNext != NULL) && (pWalker -> pNext -> sMaKien <= pAdd -> sMaKien)){
            pWalker = pWalker -> pNext;
        }
        pAdd -> pNext = pWalker -> pNext;
        pWalker -> pNext = pAdd;
    }

    if (pAdd -> pNext == NULL){
        pTail = pAdd;
    }
    return pAdd;
}`,

  b: String.raw`void KhoVanChuyen::LietKeQuaTai(int iNguongKhoiLuong){
    KienHang *pWalker = pHead;
    while (pWalker != NULL){
        if (pWalker -> iKhoiLuong > iNguongKhoiLuong){
            cout << "Ma Kien: " << pWalker -> sMaKien << endl;
            cout << "Ten Khach: " << pWalker -> sTenKhach << endl;
            cout << "Khoi Luong: " << pWalker -> iKhoiLuong << endl;
            cout << "Ngay Gui: " << pWalker -> dNgayGui.d << "/" << pWalker -> dNgayGui.m << "/" << pWalker -> dNgayGui.y << endl;
            cout << endl;
        }
        pWalker = pWalker -> pNext;
    }
}`,

  c: String.raw`void KhoVanChuyen::XuatKien(int n){
    if (n <= 0 || pHead == NULL) return;

    for (int i = 0; i < n && pHead != NULL; i++){
        KienHang *Min = pHead;
        KienHang *Prev_Min = NULL;

        KienHang *pWalker = pHead;
        KienHang *pPrev = NULL;

        while (pWalker != NULL){
            Date a = pWalker -> dNgayGui;
            Date b = Min -> dNgayGui;

            ll tmp1 = a.y * 10000 + a.m * 100 + a.d;
            ll tmp2 = b.y * 10000 + b.m * 100 + b.d;

            if (tmp1 < tmp2){
                Min = pWalker;
                Prev_Min = pPrev;
            }
            pPrev = pWalker;
            pWalker = pWalker -> pNext;
        }
        cout << "Ma Kien: " << Min -> sMaKien << endl;
        cout << "Ten Khach: " << Min -> sTenKhach << endl;
        cout << "Khoi Luong: " << Min -> iKhoiLuong << endl;
        cout << "Ngay Gui: " << Min -> dNgayGui.d << "/" << Min -> dNgayGui.m << "/" << Min -> dNgayGui.y << endl;
        cout << endl;

        if (Prev_Min == NULL){
            pHead = Min -> pNext;
        }
        else{
            Prev_Min -> pNext = Min -> pNext;
        }

        if (Min == pTail){
            pTail = Prev_Min;
        }
        delete Min;
    }

}`,

  main: String.raw`int main()
{
    KhoVanChuyen kho;

    kho.ThemKienHang(KienHang("KH03", "Binh", 18, Date(15, 11, 2025)));
    kho.ThemKienHang(KienHang("KH01", "An", 8, Date(20, 11, 2025)));
    kho.ThemKienHang(KienHang("KH05", "Dung", 25, Date(10, 11, 2025)));
    kho.ThemKienHang(KienHang("KH02", "Chi", 12, Date(12, 11, 2025)));
    kho.ThemKienHang(KienHang("KH04", "Em", 30, Date(10, 11, 2025)));

    cout << "===== DANH SACH BAN DAU =====" << endl;
    kho.LietKeQuaTai(0);

    cout << "\n===== KIEN HANG QUA TAI (> 20KG) =====" << endl;
    kho.LietKeQuaTai(20);

    cout << "\n===== XUAT 2 KIEN SOM NHAT =====" << endl;
    kho.XuatKien(2);

    cout << "\n===== DANH SACH CON LAI =====" << endl;
    kho.LietKeQuaTai(0);

    return 0;
}`
};
