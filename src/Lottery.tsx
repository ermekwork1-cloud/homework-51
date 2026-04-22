interface Props {
    number: number
}
const Lottery = (props: Props) => {
    return (
        <div className={'lotteryBall'}>
            {props.number}
        </div>
    );
};

export default Lottery;