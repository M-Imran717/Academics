import io
import base64
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

class GraphManager:
    def __init__(self):
        try:
            self.__color = "#4f46e5"
        except Exception as e:
            print("Problem in GraphManager:", e)
            self.__color = "#4f46e5"

    def make_bar_graph(self, labels, values, title):
        try:
            if len(labels) == 0 or len(values) == 0:
                return ""
            figure, axis = plt.subplots(figsize=(8, 4))
            bars = axis.bar(labels, values, color=self.__color)
            axis.set_title(title)
            axis.set_ylabel("Average %")
            axis.set_ylim(0, 100)
            for bar, value in zip(bars, values):
                axis.text(bar.get_x() + bar.get_width() / 2, value + 1, str(value), ha="center")
            plt.setp(axis.get_xticklabels(), rotation=30, ha="right", fontsize=9)
            plt.tight_layout()
            buffer = io.BytesIO()
            plt.savefig(buffer, format="png")
            plt.close(figure)
            image_text = base64.b64encode(buffer.getvalue()).decode("utf-8")
            return "data:image/png;base64," + image_text
        except Exception as e:
            print("Error in make_bar_graph", e)
            return ""