<%@ Page Title="" Language="C#" MasterPageFile="~/App.Master" AutoEventWireup="true" CodeBehind="Default.aspx.cs" Inherits="DMC_System.iForms.Security.Default" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">
    <%# FormHeader() %>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder1" runat="server">

    <%# Body() %>

    <%# Footer() %>

</asp:Content>
