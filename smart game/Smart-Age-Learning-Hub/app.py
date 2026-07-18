from flask import Flask, render_template, request

app = Flask(__name__)


# Home Page
@app.route("/")
def home():
    return render_template("index.html")


# Games Page
@app.route("/games/<age>")
def games(age):
    return render_template("games.html", age=age)


# Quiz Page
@app.route("/quiz/<game>")
def quiz(game):
    return render_template("quiz.html", game=game)


# Result Page
@app.route("/result")
def result():

    score = int(request.args.get("score", 0))
    game = request.args.get("game")

    total = 5

    percentage = round((score / total) * 100)

    if percentage >= 90:
        grade = "A+"
        message = "🎉 Excellent!"

    elif percentage >= 75:
        grade = "A"
        message = "👏 Very Good!"

    elif percentage >= 60:
        grade = "B"
        message = "👍 Good Job!"

    elif percentage >= 40:
        grade = "C"
        message = "🙂 Keep Practicing!"

    else:
        grade = "F"
        message = "📚 Practice More!"

    return render_template(
        "result.html",
        score=score,
        total=total,
        percentage=percentage,
        grade=grade,
        message=message,
        game=game
    )


if __name__ == "__main__":
    app.run(debug=True)