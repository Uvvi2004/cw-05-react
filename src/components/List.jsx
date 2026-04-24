import React, { Component } from 'react';

class List extends Component {
    render() {
        return (
            <ul className="list">
                {this.props.items.map(item => {
                    return (
                        <li key={item.name} className="list-item">
                            {item.name}
                        </li>
                    );
                })}
            </ul>
        );
    }
}

export default List;
