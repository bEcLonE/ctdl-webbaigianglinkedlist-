const cppBase = "#include <iostream>\n#include <utility>\nusing namespace std;\n\ntemplate <class DataType>\nclass LinkedList;\n\ntemplate <class DataType>\nclass Node\n{\n    friend LinkedList<DataType>;\nprivate:\n    DataType _data;\n    Node* _pNext;\npublic:\n    Node(DataType data);\n    void display();\n};\n\ntemplate <class DataType>\nNode<DataType>::Node(DataType data)\n{\n    _data = data;\n    _pNext = NULL;\n}\n\ntemplate <class DataType>\nvoid Node<DataType>::display()\n{\n    cout << _data << endl;\n}\n\ntemplate <class DataType>\nclass LinkedList\n{\n    Node<DataType>* _pHead;\n    Node<DataType>* _pTail;\n    int _iSize;\npublic:\n    LinkedList();\n    ~LinkedList();\n\n    void addHead(DataType data);\n    void addTail(DataType data);\n    void addAfter(Node<DataType>* node, DataType data);\n    Node<DataType>* search(DataType data);\n    Node<DataType>* searchPre(Node<DataType>* node);\n    void removeHead();\n    void removeTail();\n    void remove(DataType data);\n    void selectionSort();\n    int getSize();\n    void display();\n    void clear();\n};\n\ntemplate <class DataType>\nLinkedList<DataType>::LinkedList()\n{\n    _pHead = _pTail = NULL;\n    _iSize = 0;\n}\n\ntemplate <class DataType>\nLinkedList<DataType>::~LinkedList()\n{\n    clear();\n}";
const lessons = {
  "duyet": {
    "title": "Duyệt danh sách",
    "method": "display()",
    "pages": "mục 3.4.2.1, trang 64",
    "intro": "Dùng con trỏ phụ <code>pWalker</code> để xử lý lần lượt từng node từ đầu danh sách.",
    "steps": [
      "Gán <code>pWalker = _pHead</code>.",
      "Khi <code>pWalker != NULL</code>, gọi <code>pWalker->display()</code> để in dữ liệu của node hiện tại.",
      "Chuyển <code>pWalker</code> sang <code>pWalker->_pNext</code>. Dừng khi <code>pWalker</code> bằng <code>NULL</code>."
    ],
    "cpp": "template <class DataType>\nvoid LinkedList<DataType>::display()\n{\n    Node<DataType>* pWalker = _pHead;\n    while (pWalker != NULL)\n    {\n        pWalker->display();\n        pWalker = pWalker->_pNext;\n    }\n}",
    "frames": [
      [
        "Đặt pWalker tại _pHead.",
        [
          4,
          15,
          7
        ],
        {
          "pWalker": 0
        },
        "Đã in  ∅"
      ],
      [
        "In 4, sau đó chuyển pWalker đến 15.",
        [
          4,
          15,
          7
        ],
        {
          "pWalker": 1
        },
        "Đã in  4"
      ],
      [
        "In 15, sau đó chuyển pWalker đến 7.",
        [
          4,
          15,
          7
        ],
        {
          "pWalker": 2
        },
        "Đã in  4, 15"
      ],
      [
        "In 7. pWalker đến NULL nên vòng lặp dừng.",
        [
          4,
          15,
          7
        ],
        {
          "pWalker": 3
        },
        "Đã in  4, 15, 7"
      ]
    ],
    "note": "Danh sách rỗng bỏ qua vòng lặp. Node cuối vẫn được xử lý trước khi <code>pWalker</code> sang <code>NULL</code>."
  },
  "them-dau": {
    "title": "Thêm vào đầu",
    "method": "addHead(data)",
    "pages": "mục 3.4.2.2, trang 65–66",
    "intro": "Tạo node <code>pAdd</code> chứa <code>data</code>. Constructor đã đặt <code>pAdd->_pNext = NULL</code>.",
    "steps": [
      "Nếu danh sách rỗng, cho <code>_pHead</code> và <code>_pTail</code> cùng trỏ tới <code>pAdd</code>.",
      "Nếu đã có node, nối <code>pAdd->_pNext</code> tới đầu cũ rồi cập nhật <code>_pHead = pAdd</code>.",
      "Tăng <code>_iSize</code> thêm 1."
    ],
    "cpp": "template <class DataType>\nvoid LinkedList<DataType>::addHead(DataType data)\n{\n    Node<DataType>* pAdd = new Node<DataType>(data);\n    if (_pHead == NULL)\n    {\n        _pHead = _pTail = pAdd;\n    }\n    else\n    {\n        pAdd->_pNext = _pHead;\n        _pHead = pAdd;\n    }\n    _iSize++;\n}",
    "frames": [
      [
        "Tạo pAdd chứa 2. Node mới chưa nằm trong danh sách.",
        [
          4,
          15,
          7
        ],
        {},
        "_iSize = 3",
        {
          "extra": [
            2,
            0
          ]
        }
      ],
      [
        "Nối pAdd->_pNext tới _pHead cũ (4).",
        [
          4,
          15,
          7
        ],
        {},
        "_iSize = 3",
        {
          "extra": [
            2,
            0,
            0
          ]
        }
      ],
      [
        "Cho _pHead trỏ đến pAdd, sau đó tăng _iSize.",
        [
          2,
          4,
          15,
          7
        ],
        {
          "pAdd": 0
        },
        "_iSize = 4"
      ]
    ]
  },
  "them-cuoi": {
    "title": "Thêm vào cuối",
    "method": "addTail(data)",
    "pages": "mục 3.4.2.2, trang 66–67",
    "intro": "Tạo node <code>pAdd</code> chứa <code>data</code>. Constructor đã đặt <code>pAdd->_pNext = NULL</code>.",
    "steps": [
      "Nếu danh sách rỗng, cho <code>_pHead</code> và <code>_pTail</code> cùng trỏ tới <code>pAdd</code>.",
      "Nếu đã có node, nối <code>_pTail->_pNext = pAdd</code> rồi cập nhật <code>_pTail = pAdd</code>.",
      "Tăng <code>_iSize</code> thêm 1."
    ],
    "cpp": "template <class DataType>\nvoid LinkedList<DataType>::addTail(DataType data)\n{\n    Node<DataType>* pAdd = new Node<DataType>(data);\n    if (_pHead == NULL)\n    {\n        _pHead = _pTail = pAdd;\n    }\n    else\n    {\n        _pTail->_pNext = pAdd;\n        _pTail = pAdd;\n    }\n    _iSize++;\n}",
    "frames": [
      [
        "Tạo pAdd chứa 40, với _pNext = NULL.",
        [
          4,
          15,
          7
        ],
        {},
        "_iSize = 3",
        {
          "extra": [
            40,
            2
          ]
        }
      ],
      [
        "Cho _pTail->_pNext trỏ đến pAdd.",
        [
          4,
          15,
          7
        ],
        {},
        "_iSize = 3",
        {
          "extra": [
            40,
            2
          ],
          "toExtra": 2
        }
      ],
      [
        "Dời _pTail đến 40, sau đó tăng _iSize.",
        [
          4,
          15,
          7,
          40
        ],
        {
          "pAdd": 3
        },
        "_iSize = 4"
      ]
    ]
  },
  "them-giua": {
    "title": "Thêm vào giữa",
    "method": "addAfter(node, data)",
    "pages": "mục 3.4.2.2, trang 67–68",
    "intro": "Chèn node mới ngay sau <code>node</code> đã biết. Muốn chèn vào vị trí thứ ba, trước hết tìm node ở vị trí thứ hai.",
    "steps": [
      "Cho <code>pAdd->_pNext = node->_pNext</code> để giữ liên kết tới phần đuôi phía sau.",
      "Cho <code>node->_pNext = pAdd</code>. Nếu <code>node == _pTail</code>, cập nhật <code>_pTail</code> rồi tăng <code>_iSize</code>.",
      "Nếu <code>node == NULL</code>, gọi <code>addHead(data)</code> để chèn đầu."
    ],
    "cpp": "template <class DataType>\nvoid LinkedList<DataType>::addAfter(Node<DataType>* node, DataType data)\n{\n    if (node != NULL)\n    {\n        Node<DataType>* pAdd = new Node<DataType>(data);\n        pAdd->_pNext = node->_pNext;\n        node->_pNext = pAdd;\n        if (node == _pTail)\n            _pTail = pAdd;\n        _iSize++;\n    }\n    else\n    {\n        addHead(data);\n    }\n}",
    "frames": [
      [
        "Vị trí chèn nằm ngay sau node 15. Tạo pAdd chứa 9.",
        [
          4,
          15,
          7
        ],
        {
          "node": 1
        },
        "_iSize = 3",
        {
          "extra": [
            9,
            1
          ]
        }
      ],
      [
        "Nối pAdd->_pNext tới node 7 trước.",
        [
          4,
          15,
          7
        ],
        {
          "node": 1
        },
        "_iSize = 3",
        {
          "extra": [
            9,
            1,
            2
          ]
        }
      ],
      [
        "Nối node->_pNext tới pAdd, sau đó tăng _iSize.",
        [
          4,
          15,
          9,
          7
        ],
        {
          "node": 1,
          "pAdd": 2
        },
        "_iSize = 4"
      ]
    ],
    "note": "Bản in truyền <code>pAdd</code> vào <code>addHead</code>, dù hàm nhận <code>data</code>. Bản chạy được gọi <code>addHead(data)</code> trực tiếp ở nhánh <code>NULL</code> và chỉ tăng <code>_iSize</code> một lần.",
    "original": "template <class DataType>\nvoid LinkedList<DataType>::addAfter(Node<DataType>* node, DataType data)\n{\n    Node<DataType>* pAdd = new Node<DataType>(data);\n    if (node != NULL)\n    {\n        pAdd->_pNext = node->_pNext;\n        node->_pNext = pAdd;\n        if (node == _pTail)\n            _pTail = pAdd;\n    }\n    else\n    {\n        addHead(pAdd);\n    }\n    _iSize++;\n}"
  },
  "tim-khoa": {
    "title": "Tìm theo khóa",
    "method": "search(data)",
    "pages": "mục 3.4.2.3, trang 69",
    "intro": "Trả về con trỏ đến node đầu tiên có <code>_data</code> bằng khóa cho trước.",
    "steps": [
      "Khởi tạo <code>p = _pHead</code>.",
      "Khi <code>p != NULL</code> và <code>p->_data != data</code>, cập nhật <code>p = p->_pNext</code>.",
      "Trả về <code>p</code>. Nếu hết danh sách mà chưa gặp khóa, kết quả là <code>NULL</code>."
    ],
    "cpp": "template <class DataType>\nNode<DataType>* LinkedList<DataType>::search(DataType data)\n{\n    Node<DataType>* p = _pHead;\n    while ((p != NULL) && (p->_data != data))\n        p = p->_pNext;\n    return p;\n}",
    "frames": [
      [
        "Tìm khóa 7. So sánh 4 với 7.",
        [
          4,
          15,
          7
        ],
        {
          "p": 0
        },
        "4 ≠ 7"
      ],
      [
        "Tiến một node. So sánh 15 với 7.",
        [
          4,
          15,
          7
        ],
        {
          "p": 1
        },
        "15 ≠ 7"
      ],
      [
        "Gặp khóa 7. Trả về địa chỉ của node hiện tại.",
        [
          4,
          15,
          7
        ],
        {
          "p": 2
        },
        "return p"
      ]
    ]
  },
  "tim-truoc": {
    "title": "Tìm node đứng trước",
    "method": "searchPre(node)",
    "pages": "mục 3.4.2.3, trang 69",
    "intro": "Tìm node có <code>_pNext</code> trỏ đúng vào địa chỉ <code>node</code> đã cho.",
    "steps": [
      "Đặt <code>p = _pHead</code>. Nếu <code>p == node</code>, trả về <code>NULL</code> vì node đầu không có node đứng trước.",
      "Tiến <code>p</code> theo <code>_pNext</code> cho đến lúc <code>p->_pNext == node</code> hoặc <code>p == NULL</code>.",
      "Trả về <code>p</code>, tức địa chỉ của node đứng trước nếu tìm được."
    ],
    "cpp": "template <class DataType>\nNode<DataType>* LinkedList<DataType>::searchPre(Node<DataType>* node)\n{\n    Node<DataType>* p = _pHead;\n    if (p == node)\n        return NULL;\n    while ((p != NULL) && (p->_pNext != node))\n        p = p->_pNext;\n    return p;\n}",
    "frames": [
      [
        "Tìm node đứng trước node 7. p xuất phát ở 4.",
        [
          4,
          15,
          7
        ],
        {
          "p": 0,
          "node": 2
        },
        "p->_pNext trỏ đến 15"
      ],
      [
        "p đến 15. Kiểm tra địa chỉ trong ô _pNext.",
        [
          4,
          15,
          7
        ],
        {
          "p": 1,
          "node": 2
        },
        "p->_pNext == node"
      ],
      [
        "Trả về địa chỉ của node 15.",
        [
          4,
          15,
          7
        ],
        {
          "p": 1,
          "node": 2
        },
        "return p"
      ]
    ],
    "note": "Đầu vào của bài là con trỏ tới một node cụ thể. Với code in trong sách, <code>searchPre(NULL)</code> sẽ trả về đuôi nếu danh sách có phần tử."
  },
  "xoa-dau": {
    "title": "Xóa phần tử đầu",
    "method": "removeHead()",
    "pages": "mục 3.4.2.4, trang 70",
    "intro": "Giữ địa chỉ node đầu trong <code>pTemp</code> để có thể giải phóng sau khi chuyển đầu danh sách.",
    "steps": [
      "Nếu <code>_pHead != NULL</code>, gán <code>pTemp = _pHead</code>.",
      "Cập nhật <code>_pHead = _pHead->_pNext</code> rồi <code>delete pTemp</code>.",
      "Nếu đầu mới bằng <code>NULL</code>, đặt <code>_pTail = NULL</code>. Giảm <code>_iSize</code> một đơn vị."
    ],
    "cpp": "template <class DataType>\nvoid LinkedList<DataType>::removeHead()\n{\n    if (_pHead != NULL)\n    {\n        Node<DataType>* pTemp = _pHead;\n        _pHead = _pHead->_pNext;\n        delete pTemp;\n        if (_pHead == NULL)\n            _pTail = NULL;\n        _iSize--;\n    }\n}",
    "frames": [
      [
        "Giữ địa chỉ node đầu (4) trong pTemp.",
        [
          4,
          15,
          7
        ],
        {
          "pTemp": 0
        },
        "_iSize = 3"
      ],
      [
        "Dời _pHead sang 15 trước khi giải phóng node 4.",
        [
          4,
          15,
          7
        ],
        {
          "pTemp": 0
        },
        "_iSize = 3",
        {
          "head": 1
        }
      ],
      [
        "Giải phóng node 4 và giảm _iSize.",
        [
          15,
          7
        ],
        {},
        "_iSize = 2"
      ]
    ]
  },
  "xoa-cuoi": {
    "title": "Xóa phần tử cuối",
    "method": "removeTail()",
    "pages": "mục 3.4.2.4, trang 71",
    "intro": "Dùng <code>searchPre(_pTail)</code> để tìm node đứng trước <code>_pTail</code>, sau đó giải phóng node được giữ trong <code>pTemp</code>.",
    "steps": [
      "Nếu danh sách rỗng, kết thúc. Nếu có phần tử, giữ địa chỉ <code>_pTail</code> trong <code>pTemp</code>.",
      "Gán <code>_pTail = searchPre(_pTail)</code> rồi gọi <code>delete pTemp</code>.",
      "Nếu còn đuôi mới thì đặt <code>_pTail->_pNext = NULL</code>. Nếu đuôi mới là <code>NULL</code>, đặt cả <code>_pHead = NULL</code>. Giảm <code>_iSize</code>."
    ],
    "cpp": "template <class DataType>\nvoid LinkedList<DataType>::removeTail()\n{\n    if (_pHead == NULL)\n        return;\n    Node<DataType>* pTemp = _pTail;\n    _pTail = searchPre(_pTail);\n    delete pTemp;\n    if (_pTail != NULL)\n        _pTail->_pNext = NULL;\n    else\n        _pHead = NULL;\n    _iSize--;\n}",
    "frames": [
      [
        "Giữ địa chỉ _pTail (node 7) trong pTemp.",
        [
          4,
          15,
          7
        ],
        {
          "pTemp": 2
        },
        "_iSize = 3"
      ],
      [
        "searchPre tìm được node 15. Dời _pTail đến 15.",
        [
          4,
          15,
          7
        ],
        {
          "pTemp": 2
        },
        "_iSize = 3",
        {
          "tail": 1
        }
      ],
      [
        "Giải phóng 7, đặt _pNext của 15 là NULL và giảm _iSize.",
        [
          4,
          15
        ],
        {},
        "_iSize = 2"
      ]
    ],
    "note": "Danh sách liên kết đơn phải duyệt để tìm node đứng trước đuôi, dù đã có <code>_pTail</code>."
  },
  "xoa-khoa": {
    "title": "Xóa theo giá trị",
    "method": "remove(data)",
    "pages": "mục 3.4.2.4, trang 72–73",
    "intro": "Tìm và xóa node đầu tiên có giá trị <code>data</code>.",
    "steps": [
      "Duyệt bằng <code>pWalker</code> từ đầu, dùng <code>pTemp</code> để giữ địa chỉ node ngay trước <code>pWalker</code>.",
      "Nếu không tìm thấy, kết thúc. Nếu tìm thấy ở đầu, gọi <code>removeHead()</code>.",
      "Nếu tìm thấy sau đầu, nối <code>pTemp->_pNext</code> sang node sau <code>pWalker</code>, cập nhật đuôi nếu cần, giải phóng <code>pWalker</code> và giảm <code>_iSize</code>."
    ],
    "cpp": "template <class DataType>\nvoid LinkedList<DataType>::remove(DataType data)\n{\n    Node<DataType>* pWalker = _pHead, *pTemp = NULL;\n    while ((pWalker != NULL) && (pWalker->_data != data))\n    {\n        pTemp = pWalker;\n        pWalker = pWalker->_pNext;\n    }\n    if (pWalker == NULL) return;\n    if (pTemp != NULL)\n    {\n        if (pWalker == _pTail)\n        {\n            _pTail = pTemp;\n            _pTail->_pNext = NULL;\n        }\n        pTemp->_pNext = pWalker->_pNext;\n        delete pWalker;\n        _iSize--;\n    }\n    else\n        removeHead();\n}",
    "frames": [
      [
        "Tìm để xóa giá trị 15. pWalker bắt đầu ở 4.",
        [
          4,
          15,
          7
        ],
        {
          "pWalker": 0
        },
        "pTemp = NULL  |  _iSize = 3"
      ],
      [
        "Gặp 15. pTemp giữ node 4, ngay trước pWalker.",
        [
          4,
          15,
          7
        ],
        {
          "pTemp": 0,
          "pWalker": 1
        },
        "_iSize = 3"
      ],
      [
        "Nối _pNext của 4 sang 7, bỏ qua node 15.",
        [
          4,
          15,
          7
        ],
        {
          "pTemp": 0,
          "pWalker": 1
        },
        "_iSize = 3",
        {
          "skip": 1
        }
      ],
      [
        "Giải phóng node 15 và giảm _iSize.",
        [
          4,
          7
        ],
        {},
        "_iSize = 2"
      ]
    ],
    "note": "Bản in thiếu nhánh cho trường hợp khóa nằm ngay đầu. Bản chạy được bổ sung <code>else removeHead();</code>.",
    "original": "template <class DataType>\nvoid LinkedList<DataType>::remove(DataType data)\n{\n    Node<DataType>* pWalker = _pHead, *pTemp = NULL;\n    while ((pWalker != NULL) && (pWalker->_data != data))\n    {\n        pTemp = pWalker;\n        pWalker = pWalker->_pNext;\n    }\n    if (pWalker == NULL) return;\n    if (pTemp != NULL)\n    {\n        if (pWalker == _pTail)\n        {\n            _pTail = pTemp;\n            _pTail->_pNext = NULL;\n        }\n        pTemp->_pNext = pWalker->_pNext;\n        delete pWalker;\n        _iSize--;\n    }\n}"
  },
  "xoa-het": {
    "title": "Xóa tất cả",
    "method": "clear()",
    "pages": "mục 3.4.2.4, trang 73",
    "intro": "Xóa đầu lặp lại cho đến khi danh sách rỗng.",
    "steps": [
      "Khi <code>_pHead != NULL</code>, gọi <code>removeHead()</code>.",
      "Mỗi lần gọi giải phóng một node và giảm <code>_iSize</code> một đơn vị.",
      "Dừng khi <code>_pHead == NULL</code>. Khi đó <code>_pTail == NULL</code> và <code>_iSize == 0</code>."
    ],
    "cpp": "template <class DataType>\nvoid LinkedList<DataType>::clear()\n{\n    while (_pHead != NULL)\n        removeHead();\n}",
    "frames": [
      [
        "Bắt đầu với ba phần tử.",
        [
          4,
          15,
          7
        ],
        {},
        "_iSize = 3"
      ],
      [
        "removeHead() giải phóng node 4.",
        [
          15,
          7
        ],
        {},
        "_iSize = 2"
      ],
      [
        "removeHead() tiếp tục giải phóng node 15.",
        [
          7
        ],
        {},
        "_iSize = 1"
      ],
      [
        "Giải phóng node cuối. Hai con trỏ đầu và cuối đều là NULL.",
        [],
        {},
        "_iSize = 0"
      ]
    ]
  },
  "sap-xep": {
    "title": "Sắp xếp Selection Sort",
    "method": "selectionSort()",
    "pages": "mục 3.4.2.5, trang 73–74",
    "intro": "Sắp xếp tăng dần bằng cách tìm giá trị nhỏ nhất trong phần chưa sắp xếp rồi đưa về đầu phần đó.",
    "steps": [
      "Đặt <code>p</code> ở đầu đoạn chưa sắp xếp, gán <code>pMin = p</code>.",
      "Duyệt phần sau <code>p</code> bằng <code>q</code>. Nếu <code>q->_data</code> nhỏ hơn giá trị nhỏ nhất hiện tại, gán <code>pMin = q</code>.",
      "Dùng <code>swap(pMin->_data, p->_data)</code> để đổi dữ liệu. Tiến <code>p</code> sang node kế tiếp rồi lặp."
    ],
    "cpp": "template <class DataType>\nvoid LinkedList<DataType>::selectionSort()\n{\n    Node<DataType>* pMin;\n    Node<DataType>* p, *q;\n    for (p = _pHead; p != NULL && p->_pNext != NULL; p = p->_pNext)\n    {\n        pMin = p;\n        for (q = p->_pNext; q != NULL; q = q->_pNext)\n            if (q->_data < pMin->_data)\n                pMin = q;\n        swap(pMin->_data, p->_data);\n    }\n}",
    "frames": [
      [
        "Lượt 1: p đặt ở 15. So sánh q (7) với giá trị nhỏ nhất.",
        [
          15,
          7,
          4
        ],
        {
          "p": 0,
          "pMin": 0,
          "q": 1
        },
        "7 < 15"
      ],
      [
        "Cập nhật pMin sang 7. q tới 4 và tiếp tục so sánh.",
        [
          15,
          7,
          4
        ],
        {
          "p": 0,
          "pMin": 1,
          "q": 2
        },
        "4 < 7"
      ],
      [
        "pMin ở node 4. Hoán đổi dữ liệu 4 và 15.",
        [
          15,
          7,
          4
        ],
        {
          "p": 0,
          "pMin": 2
        },
        "swap(4, 15)"
      ],
      [
        "Lượt 2: p ở 7. So sánh với 15.",
        [
          4,
          7,
          15
        ],
        {
          "p": 1,
          "pMin": 1,
          "q": 2
        },
        "15 > 7  |  pMin giữ nguyên"
      ],
      [
        "Danh sách đã tăng dần. Các liên kết _pNext giữ nguyên.",
        [
          4,
          7,
          15
        ],
        {},
        "4, 7, 15"
      ]
    ],
    "note": "Bản chạy được dùng thống nhất tên <code>pMin</code> và kiểm tra <code>p != NULL</code> trước khi đọc <code>p->_pNext</code>.",
    "original": "template <class DataType>\nvoid LinkedList<DataType>::selectionSort()\n{\n    Node<DataType>* pMin;  // trỏ đến phần tử có data min\n    Node<DataType>* p, *q;\n    for (p = _pHead; p->_pNext != NULL; p = p->_pNext)\n    {\n        min = p;\n        for (q = p->_pNext; q != NULL; q = q->_pNext)\n            if (q->_data < min->_data)\n                min = q;\n        swap(min->_data, p->_data);\n    }\n}"
  },
  "kich-thuoc": {
    "title": "Lấy số phần tử",
    "method": "getSize()",
    "pages": "mục 3.4.2.6, trang 74",
    "intro": "Số phần tử đã được lưu sẵn trong <code>_iSize</code>.",
    "steps": [
      "Khởi tạo <code>_iSize = 0</code> khi danh sách rỗng.",
      "Sau mỗi lần thêm thành công, tăng <code>_iSize</code>. Sau mỗi lần xóa thành công, giảm <code>_iSize</code>.",
      "Hàm <code>getSize()</code> chỉ trả về <code>_iSize</code>, với thời gian <code>O(1)</code>."
    ],
    "cpp": "template <class DataType>\nint LinkedList<DataType>::getSize()\n{\n    return _iSize;\n}",
    "frames": [
      [
        "Danh sách đang có ba node. _iSize đã lưu giá trị 3.",
        [
          4,
          15,
          7
        ],
        {},
        "_iSize = 3"
      ],
      [
        "Gọi getSize() và đọc trực tiếp biến _iSize.",
        [
          4,
          15,
          7
        ],
        {},
        "return _iSize"
      ],
      [
        "Nhận kết quả 3 mà không duyệt các node.",
        [
          4,
          15,
          7
        ],
        {},
        "getSize() → 3"
      ]
    ]
  }
};
