# VectorShift Pipeline Builder

## Quick Start

### 1. Start the Backend
Open a terminal in this folder and run:
```
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```
Backend runs at http://localhost:8000

### 2. Start the Frontend
Open a SECOND terminal in this folder and run:
```
cd frontend
npm install
npm start
```
Frontend opens at http://localhost:3000

## Done!
- Drag nodes from the toolbar onto the canvas
- Connect them by dragging between handles
- Click "Submit Pipeline" to analyze


---

# Screenshots

## 1. Valid DAG (Successful Pipeline Analysis)
![Valid DAG](./screenshots/valid-dag.png)

---

## 2. Cycle Error Detection (Invalid DAG)
![Cycle Error](./screenshots/cycle-error.png)

---

## 3. Cycle Connection Example
![Cycle Connection Example](./screenshots/cycle-connection-example.png)

---

## 4. Invalid DAG Cycle Example
![Invalid DAG Example](./screenshots/invalid-dag-cycle-example.png)

---

# Node Types

## 5. Input Node
![Input Node](./screenshots/input-node.png)

---

## 6. LLM Node
![LLM Node](./screenshots/llm-node.png)

---

## 7. Filter Node
![Filter Node](./screenshots/filter-node.png)

---

## 8. Transform Node
![Transform Node](./screenshots/transform-node.png)

---

## 9. Merge Node
![Merge Node](./screenshots/merge-node.png)

---

## 10. Delay Node
![Delay Node](./screenshots/delay-node.png)

---

## 11. Output Node
![Output Node](./screenshots/output-node.png)
