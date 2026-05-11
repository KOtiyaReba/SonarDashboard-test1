from flask import Blueprint, render_template

ui_bp = Blueprint('ui', __name__)

@ui_bp.route("/", methods=["GET"])
def dashboard():
    """
    Serves the React frontend's entry point.
    """
    return render_template("index.html")

@ui_bp.route("/scan_history/<project_key>", methods=["GET"])
def scan_history(project_key):
    """
    Redirects to the main dashboard as React handles routing internally 
    or via the main page state.
    """
    return render_template("index.html")
