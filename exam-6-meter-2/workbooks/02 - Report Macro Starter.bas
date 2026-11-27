Attribute VB_Name = "ReportModule"
Option Explicit

Public Sub Report()
    With ThisWorkbook.Worksheets("Scores").PageSetup
        .PrintTitleRows = ""
        .PrintGridlines = True
    End With
    ThisWorkbook.Worksheets("Scores").PrintPreview
End Sub
